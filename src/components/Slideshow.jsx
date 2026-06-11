import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, MonitorUp, ZoomIn, ZoomOut } from 'lucide-react'

const escapeHtml = (s) =>
  String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))

// Clamp the user size multiplier to a sane range.
const SCALE_MIN = 0.5
const SCALE_MAX = 1.8
const clampScale = (s) => Math.min(SCALE_MAX, Math.max(SCALE_MIN, Math.round(s * 10) / 10))

// Base slide font in px for a given viewport width — mirrors the CSS
// clamp(28px, 6.2vw, 88px) but computable in JS so we can shrink-to-fit.
const baseFontPx = (vw) => Math.min(88, Math.max(28, 0.062 * vw))

// Fit `basePx` so `content` (measured at basePx) fits inside `availW × availH`.
// Text height/width scale ~linearly with font size, so a single pass is enough.
const fitFontPx = (availW, availH, scrollW, scrollH, basePx) => {
  if (!scrollW || !scrollH) return basePx
  const factor = Math.min(1, (availH * 0.94) / scrollH, (availW * 0.96) / scrollW)
  return Math.max(14, basePx * factor)
}

// Write the base document for the TV output window. Same fonts/background as the
// laptop slide so the two screens match; the #slide / #label nodes are filled in
// by paintTv() on every navigation. An in-window click handler enters true
// fullscreen on the TV (the only reliable way to hide the OS taskbar — a
// fullscreen request needs a user gesture inside *this* window, which the
// opener's click cannot provide).
function writeTvDoc(win, title) {
  win.document.open()
  win.document.write(`<!doctype html><html lang="ta"><head><meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Tamil:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { height: 100%; }
  body {
    background: radial-gradient(120% 120% at 20% 0%, #1B2550 0%, #0B1022 60%, #070A15 100%);
    color: #fff; overflow: hidden; cursor: none;
    font-family: "Noto Serif Tamil", serif;
  }
  #wrap { height: 100%; display: grid; place-items: center; text-align: center; padding: 0 6vw; overflow: hidden; }
  #slide p {
    font-weight: 500; line-height: 1.25; margin: 1.5vh 0;
    font-size: var(--fs, clamp(28px, 6.2vw, 88px));
    text-shadow: 0 2px 18px rgba(0,0,0,0.55);
  }
  #label {
    position: fixed; bottom: 3vh; left: 50%; transform: translateX(-50%);
    font-family: "Noto Sans Tamil", sans-serif;
    font-size: clamp(12px, 1.6vw, 20px); color: rgba(245,200,120,0.8);
  }
</style></head>
<body>
  <div id="wrap"><div id="slide"></div></div>
  <div id="label"></div>
  <script>
    (function () {
      // Silent fallback: if the laptop's fullscreen request was blocked, a click
      // anywhere on the TV still enters fullscreen. Nothing is shown on screen.
      document.addEventListener('click', function () {
        var el = document.documentElement;
        if (!document.fullscreenElement && el.requestFullscreen)
          el.requestFullscreen().catch(function () {});
      });
      // Forward navigation keys back to the controller (laptop) window so the
      // arrow keys keep working even when this TV window holds keyboard focus.
      document.addEventListener('keydown', function (e) {
        if (window.opener && !window.opener.closed)
          window.opener.postMessage({ source: 'thuthi_tv', key: e.key }, '*');
      });
    })();
  </script>
</body></html>`)
  win.document.close()
}

// Fullscreen presenter — fills the whole display like a PowerPoint slide and,
// when a second screen (e.g. a TV over HDMI in *extend* mode) is detected, can
// push the slideshow onto that screen while the laptop keeps the controls.
export default function Slideshow({ song, startAt = 0, onClose }) {
  const total = song.stanzas.length
  const [slide, setSlide] = useState(Math.min(startAt, total - 1))
  const [uiVisible, setUiVisible] = useState(true)
  const [hasExternal, setHasExternal] = useState(false)
  const [tvLive, setTvLive] = useState(false)
  // User size multiplier for the lyrics, persisted across songs/sessions.
  const [scale, setScale] = useState(() => {
    try {
      const v = Number(localStorage.getItem('thuthi.slideScale'))
      return v >= SCALE_MIN && v <= SCALE_MAX ? v : 1
    } catch {
      return 1
    }
  })
  const rootRef = useRef(null)
  const hideTimer = useRef(null)
  const tvRef = useRef(null)
  // ScreenDetails cached at mount so openOnTv can position + fullscreen the TV
  // window synchronously, without an await that would break the click's
  // user activation (the thing browsers require to enter fullscreen).
  const screenDetailsRef = useRef(null)
  const fitBoxRef = useRef(null)
  const fitContentRef = useRef(null)
  // True only when the user intentionally leaves (X / Esc). Guards the
  // fullscreenchange handler so an incidental fullscreen drop — e.g. the TV
  // window grabbing focus — can't tear down the presenter.
  const closingRef = useRef(false)

  const current = song.stanzas[slide]
  const label = current.kind === 'pallavi' ? 'பல்லவி' : 'சரணம்'
  const go = useCallback(
    (d) => setSlide((s) => (s + d + total) % total),
    [total],
  )

  useEffect(() => {
    try {
      localStorage.setItem('thuthi.slideScale', String(scale))
    } catch {
      /* private mode / storage disabled */
    }
  }, [scale])

  // Detect a second screen so we can offer "Present on TV".
  useEffect(() => {
    let detail
    const sync = () => setHasExternal((detail?.screens?.length || 0) > 1)
    if (window.getScreenDetails) {
      window
        .getScreenDetails()
        .then((d) => {
          detail = d
          screenDetailsRef.current = d
          sync()
          d.addEventListener('screenschange', sync)
        })
        .catch(() => {})
    } else if (window.screen?.isExtended) {
      setHasExternal(true)
    }
    return () => detail?.removeEventListener?.('screenschange', sync)
  }, [])

  // Enter fullscreen on the laptop's own screen. We deliberately never pass a
  // `{ screen }` option here: doing so *moves* this one element onto the TV and
  // leaves the laptop blank. The TV gets its own window instead (see openOnTv).
  const present = useCallback(async () => {
    const el = rootRef.current
    if (!el?.requestFullscreen) return
    try {
      await el.requestFullscreen()
    } catch {
      /* fullscreen may be blocked; the overlay still fills the window */
    }
  }, [])

  // Auto-present on the laptop as soon as we open.
  useEffect(() => {
    present()
  }, [present])

  // Shrink-to-fit the laptop slide so even long stanzas stay fully on screen,
  // then apply the user's size multiplier. Re-runs on slide / scale / resize.
  const fitLaptop = useCallback(() => {
    const box = fitBoxRef.current
    const content = fitContentRef.current
    if (!box || !content) return
    // Measure + shrink-to-fit at the scale-independent base, then apply the
    // user's size multiplier on top. Folding `scale` into `base` before fitting
    // lets the fit step cancel it out for overflowing stanzas (the buttons then
    // appear dead or erratic); keeping it as a post-fit multiplier makes zoom
    // predictable — 100% fills the screen, + always grows, − always shrinks.
    const base = baseFontPx(window.innerWidth)
    content.style.setProperty('--slide-fs', `${base}px`)
    // scrollHeight/Width now reflect the base size; compute the fit factor.
    const fitted = fitFontPx(
      box.clientWidth,
      box.clientHeight,
      content.scrollWidth,
      content.scrollHeight,
      base,
    )
    content.style.setProperty('--slide-fs', `${fitted * scale}px`)
  }, [scale])

  useLayoutEffect(() => {
    fitLaptop()
  }, [fitLaptop, slide])

  useEffect(() => {
    window.addEventListener('resize', fitLaptop)
    return () => window.removeEventListener('resize', fitLaptop)
  }, [fitLaptop])

  // Paint the current slide into the open TV window (same-origin popup, so we
  // can touch its DOM directly). Called on every slide / scale change while it's
  // live, and shrinks the TV text to fit just like the laptop slide.
  const paintTv = useCallback(() => {
    const win = tvRef.current
    if (!win || win.closed) return
    const slideEl = win.document.getElementById('slide')
    const labelEl = win.document.getElementById('label')
    const wrap = win.document.getElementById('wrap')
    if (!slideEl) return
    slideEl.innerHTML = current.lines.map((l) => `<p>${escapeHtml(l)}</p>`).join('')
    if (labelEl) labelEl.textContent = `${song.title} · ${label}`
    if (wrap) {
      const base = baseFontPx(win.innerWidth)
      slideEl.style.setProperty('--fs', `${base}px`)
      const fitted = fitFontPx(
        wrap.clientWidth,
        wrap.clientHeight,
        slideEl.scrollWidth,
        slideEl.scrollHeight,
        base,
      )
      slideEl.style.setProperty('--fs', `${fitted * scale}px`)
    }
  }, [current, song.title, label, scale])

  // Send the TV window into true fullscreen (hides the OS taskbar). The whole
  // sequence below runs synchronously inside the "Present on TV" click so the
  // request still carries the click's user activation — the only thing that
  // lets a freshly-opened window enter fullscreen without a click inside it.
  const enterTvFullscreen = useCallback((win) => {
    if (!win || win.closed) return
    try {
      win.document.documentElement.requestFullscreen?.()?.catch(() => {})
    } catch {
      /* blocked; the TV window's own click handler is the fallback */
    }
  }, [])

  // Open a separate output window and place it on the TV (extend mode), then put
  // it straight into fullscreen. The laptop keeps showing the slide + controls;
  // this window mirrors it on the TV with no taskbar and no hint.
  const openOnTv = useCallback(() => {
    if (tvRef.current && !tvRef.current.closed) {
      paintTv()
      enterTvFullscreen(tvRef.current)
      return
    }
    // Resolve the external screen from the details cached at mount — staying
    // synchronous preserves the click's user activation for requestFullscreen.
    const d = screenDetailsRef.current
    const ext = d
      ? d.screens.find((s) => !s.isInternal) || d.screens.find((s) => s !== d.currentScreen)
      : null
    const feat = ext
      ? `popup=yes,left=${ext.availLeft},top=${ext.availTop},width=${ext.availWidth},height=${ext.availHeight}`
      : 'popup=yes,width=1280,height=720'
    const win = window.open('', 'thuthi_tv', feat)
    if (!win) {
      // Popup blocked.
      return
    }
    tvRef.current = win
    writeTvDoc(win, song.title)
    if (ext) {
      try {
        win.moveTo(ext.availLeft, ext.availTop)
        win.resizeTo(ext.availWidth, ext.availHeight)
      } catch {
        /* positioning not allowed; window still opens */
      }
    }
    paintTv()
    enterTvFullscreen(win)
    win.addEventListener('pagehide', () => {
      if (tvRef.current === win) {
        tvRef.current = null
        setTvLive(false)
      }
    })
    setTvLive(true)
    // We deliberately do NOT call window.focus() here: pulling focus back to the
    // laptop cancels the TV's just-requested fullscreen. Navigation still works
    // from either screen because the TV window forwards its key presses to us.
  }, [paintTv, enterTvFullscreen, song.title])

  // Keep the TV in sync with every slide / size change.
  useEffect(() => {
    paintTv()
  }, [paintTv])

  // Close the TV window when the presenter unmounts.
  useEffect(
    () => () => {
      if (tvRef.current && !tvRef.current.closed) tvRef.current.close()
    },
    [],
  )

  // Close the presenter only when the user *intentionally* leaves (X / Esc).
  // An incidental fullscreen drop — e.g. focus moving to the TV window — must
  // not tear the slideshow down mid-service.
  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement && closingRef.current) onClose()
    }
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [onClose])

  // Navigation shared by the laptop keyboard and keys forwarded from the TV.
  const handleKey = useCallback(
    (key) => {
      switch (key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
        case 'PageDown':
          go(1)
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          go(-1)
          break
        case '+':
        case '=':
          setScale((s) => clampScale(s + 0.1))
          break
        case '-':
        case '_':
          setScale((s) => clampScale(s - 0.1))
          break
        case 'Home':
          setSlide(0)
          break
        case 'End':
          setSlide(total - 1)
          break
        default:
      }
    },
    [go, total],
  )

  // Keyboard: arrows / space / PageUp-Down navigate, Home/End jump, Esc closes.
  useEffect(() => {
    const NAV_KEYS = new Set([
      'ArrowRight', 'ArrowDown', ' ', 'PageDown',
      'ArrowLeft', 'ArrowUp', 'PageUp', 'Home', 'End',
    ])
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closingRef.current = true
        if (document.fullscreenElement) document.exitFullscreen?.()
        else onClose()
        return
      }
      if (NAV_KEYS.has(e.key)) e.preventDefault()
      handleKey(e.key)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleKey, onClose])

  // Keys forwarded from the TV window so navigation works whichever screen has
  // keyboard focus. (Esc on the TV is ignored — it only exits the TV's own
  // fullscreen, which the in-window handler already manages.)
  useEffect(() => {
    const onMsg = (e) => {
      if (e.source !== tvRef.current) return
      const d = e.data
      if (!d || d.source !== 'thuthi_tv' || d.key === 'Escape') return
      handleKey(d.key)
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [handleKey])

  // Auto-hide cursor + controls after a moment of stillness.
  const wake = useCallback(() => {
    setUiVisible(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setUiVisible(false), 2500)
  }, [])
  useEffect(() => {
    wake()
    return () => clearTimeout(hideTimer.current)
  }, [wake, slide])

  const exit = () => {
    closingRef.current = true
    if (document.fullscreenElement) document.exitFullscreen?.()
    else onClose()
  }

  return (
    <div
      ref={rootRef}
      onMouseMove={wake}
      className={[
        'fixed inset-0 z-[60] select-none overflow-hidden',
        uiVisible ? 'cursor-default' : 'cursor-none',
      ].join(' ')}
      style={{
        background:
          'radial-gradient(120% 120% at 20% 0%, #1B2550 0%, #0B1022 60%, #070A15 100%)',
      }}
    >
      {/* tap zones: left half = prev, right half = next */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="absolute inset-y-0 left-0 z-10 w-1/2 focus:outline-none"
      />
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="absolute inset-y-0 right-0 z-10 w-1/2 focus:outline-none"
      />

      {/* the slide */}
      <div
        ref={fitBoxRef}
        className="pointer-events-none grid h-full place-items-center px-[6vw] text-center"
      >
        <div ref={fitContentRef} className="space-y-[1.5vh]">
          {current.lines.map((line, j) => (
            <p
              key={j}
              className="font-tamil font-medium leading-[1.25] text-white"
              style={{
                fontSize: 'var(--slide-fs, clamp(28px, 6.2vw, 88px))',
                textShadow: '0 2px 18px rgba(0,0,0,0.55)',
              }}
            >
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* reference label */}
      <span className="pointer-events-none absolute bottom-[3vh] left-1/2 -translate-x-1/2 font-tamil-sans text-[clamp(12px,1.6vw,20px)] text-candle-400/80">
        {song.title} · {label}
      </span>

      {/* controls overlay */}
      <div
        className={[
          'absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 px-6 pb-6 pt-16 transition-opacity duration-300',
          'bg-gradient-to-t from-black/50 to-transparent',
          uiVisible ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
      >
        <div className="flex items-center gap-3">
          <span className="font-tamil-sans text-sm tabular-nums text-white/80">
            {slide + 1} / {total}
          </span>
          {/* size adjust */}
          <div className="flex items-center gap-1 rounded-full bg-white/10 px-1 backdrop-blur">
            <button
              type="button"
              onClick={() => setScale((s) => clampScale(s - 0.1))}
              aria-label="Smaller text"
              title="Smaller text"
              className="grid h-9 w-9 place-items-center rounded-full text-white transition hover:bg-white/20"
            >
              <ZoomOut size={18} />
            </button>
            <span className="w-9 text-center font-tamil-sans text-xs tabular-nums text-white/70">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setScale((s) => clampScale(s + 0.1))}
              aria-label="Larger text"
              title="Larger text"
              className="grid h-9 w-9 place-items-center rounded-full text-white transition hover:bg-white/20"
            >
              <ZoomIn size={18} />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous"
            className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next"
            className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* top-right: move to TV + exit */}
      <div
        className={[
          'absolute right-5 top-5 z-20 flex items-center gap-2 transition-opacity duration-300',
          uiVisible ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
      >
        {hasExternal && (
          <button
            type="button"
            onClick={openOnTv}
            title="Show the slide on the TV in full screen (hides the taskbar)"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
          >
            <MonitorUp size={16} /> {tvLive ? 'TV connected' : 'Present on TV (Fullscreen)'}
          </button>
        )}
        <button
          type="button"
          onClick={exit}
          aria-label="Exit slideshow"
          className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  )
}
