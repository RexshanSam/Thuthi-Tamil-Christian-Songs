import { Instagram, Linkedin, Github, Mail, Phone, Globe } from 'lucide-react'

// Credit footer — built & owned by Rexshan.
const LINKS = [
  {
    label: 'Portfolio',
    href: 'https://rexshan-portfolio-website-master.vercel.app/',
    icon: Globe,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rexshan-s-b04984298/',
    icon: Linkedin,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/_rexshan_',
    icon: Instagram,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/RexshanSam/',
    icon: Github,
  },
  {
    label: 'Email',
    href: 'mailto:rexshansam22@gmail.com',
    icon: Mail,
  },
  {
    label: 'Call',
    href: 'tel:+919487248821',
    icon: Phone,
  },
]

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-hair pt-6 text-center">
      <p className="text-[13px] text-ink-400">
        Designed &amp; developed by{' '}
        <span className="font-display font-semibold text-candle-400">Rexshan</span>
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        {LINKS.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-hair px-3 py-1.5 text-[12px] text-ink-300 transition hover:border-candle-500/40 hover:text-candle-400"
          >
            <Icon size={14} />
            <span>{label}</span>
          </a>
        ))}
      </div>

      <p className="mt-4 text-[11px] text-ink-500">
        © {new Date().getFullYear()} Rexshan · All rights reserved
      </p>
    </footer>
  )
}
