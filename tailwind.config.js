/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "Vespers" — candlelight on midnight indigo.
        // Values are CSS vars (R G B channels) so light/dark themes swap by
        // toggling [data-theme] on <html>, and Tailwind /opacity keeps working.
        midnight: {
          900: 'rgb(var(--c-midnight-900) / <alpha-value>)',
          800: 'rgb(var(--c-midnight-800) / <alpha-value>)',
          700: 'rgb(var(--c-midnight-700) / <alpha-value>)',
          600: 'rgb(var(--c-midnight-600) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'rgb(var(--c-surface) / <alpha-value>)',
          raised: 'rgb(var(--c-surface-raised) / <alpha-value>)',
          sunken: 'rgb(var(--c-surface-sunken) / <alpha-value>)',
        },
        hair: 'rgb(var(--c-hair) / <alpha-value>)',
        candle: {
          400: 'rgb(var(--c-candle-400) / <alpha-value>)',
          500: 'rgb(var(--c-candle-500) / <alpha-value>)',
          600: 'rgb(var(--c-candle-600) / <alpha-value>)',
        },
        vox: {
          400: 'rgb(var(--c-vox-400) / <alpha-value>)',
          500: 'rgb(var(--c-vox-500) / <alpha-value>)',
          600: 'rgb(var(--c-vox-600) / <alpha-value>)',
        },
        ink: {
          100: 'rgb(var(--c-ink-100) / <alpha-value>)',
          300: 'rgb(var(--c-ink-300) / <alpha-value>)',
          500: 'rgb(var(--c-ink-500) / <alpha-value>)',
          700: 'rgb(var(--c-ink-700) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        tamil: ['"Noto Serif Tamil"', 'serif'],
        'tamil-sans': ['"Noto Sans Tamil"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(232,184,92,0.25), 0 18px 50px -12px rgba(232,184,92,0.25)',
        vox: '0 0 0 1px rgba(51,214,190,0.3), 0 0 60px -8px rgba(51,214,190,0.45)',
      },
      keyframes: {
        ripple: {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        floatUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        ripple: 'ripple 1.8s ease-out infinite',
        floatUp: 'floatUp 0.4s ease-out both',
      },
    },
  },
  plugins: [],
}
