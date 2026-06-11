import { useCallback, useEffect, useRef, useState } from 'react'

// Wraps the Web Speech API for Tamil dictation.
//
// status: 'unsupported' | 'idle' | 'listening' | 'processing' | 'error'
//   - unsupported : browser has no SpeechRecognition (e.g. Firefox)
//   - idle        : ready, not listening
//   - listening   : mic open, receiving audio
//   - processing  : speech ended, final transcript being delivered
//   - error       : last attempt failed (see `error` for the reason)
//
// transcript     : best-so-far text (interim while speaking, final after)
// onResult(text) : called with each meaningful transcript so callers can
//                  filter the song list live.

const Recognition =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : undefined

const ERROR_COPY = {
  'no-speech': 'No speech detected. Tap the mic and sing or say a line.',
  'audio-capture': 'No microphone found. Check your device and try again.',
  'not-allowed': 'Microphone access is blocked. Allow it in your browser settings.',
  'service-not-allowed': 'Microphone access is blocked. Allow it in your browser settings.',
  network: 'Speech service unreachable. Check your connection and retry.',
  aborted: '',
}

export function useVoiceSearch({ lang = 'ta-IN', onResult } = {}) {
  const supported = Boolean(Recognition)
  const [status, setStatus] = useState(supported ? 'idle' : 'unsupported')
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState('')

  const recRef = useRef(null)
  const onResultRef = useRef(onResult)
  onResultRef.current = onResult

  // Lazily build a recognizer the first time it's needed.
  const getRecognizer = useCallback(() => {
    if (recRef.current || !supported) return recRef.current
    const rec = new Recognition()
    rec.lang = lang
    rec.interimResults = true
    rec.continuous = false
    rec.maxAlternatives = 3

    rec.onresult = (event) => {
      let interim = ''
      let final = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i]
        if (res.isFinal) final += res[0].transcript
        else interim += res[0].transcript
      }
      const text = (final || interim).trim()
      if (text) {
        setTranscript(text)
        onResultRef.current?.(text)
      }
      if (final) setStatus('processing')
    }

    rec.onerror = (event) => {
      const copy = ERROR_COPY[event.error] ?? `Voice search failed (${event.error}).`
      if (event.error === 'aborted') return // user-initiated stop, not an error
      setError(copy)
      setStatus('error')
    }

    rec.onend = () => {
      // onend fires after both success and error; only relax to idle if we
      // weren't left in an error state.
      setStatus((s) => (s === 'error' ? 'error' : 'idle'))
    }

    recRef.current = rec
    return rec
  }, [lang, supported])

  const start = useCallback(() => {
    if (!supported) return
    const rec = getRecognizer()
    setError('')
    setTranscript('')
    try {
      rec.start()
      setStatus('listening')
    } catch {
      // start() throws if called while already running — restart cleanly.
      try {
        rec.stop()
      } catch {
        /* ignore */
      }
    }
  }, [getRecognizer, supported])

  const stop = useCallback(() => {
    const rec = recRef.current
    if (rec) {
      try {
        rec.stop()
      } catch {
        /* ignore */
      }
    }
    setStatus((s) => (s === 'listening' ? 'processing' : s))
  }, [])

  const reset = useCallback(() => {
    setTranscript('')
    setError('')
    if (status !== 'listening') setStatus(supported ? 'idle' : 'unsupported')
  }, [status, supported])

  useEffect(() => {
    return () => {
      const rec = recRef.current
      if (rec) {
        rec.onresult = rec.onerror = rec.onend = null
        try {
          rec.abort()
        } catch {
          /* ignore */
        }
      }
    }
  }, [])

  return { supported, status, transcript, error, start, stop, reset }
}
