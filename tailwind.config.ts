import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' }, screens: { '2xl': '1240px' } },
    extend: {
      colors: {
        paper: '#FFFFFF',
        snow: '#F7F9FF',
        mist: '#EEF2FC',
        ink: { DEFAULT: '#0B1126', soft: '#1C2442' },
        slate: { DEFAULT: '#525B78', soft: '#7B84A1' },
        line: '#E3E8F4',
        cobalt: { DEFAULT: '#2F5BFF', deep: '#1E3FD6', wash: '#EBF0FF' },
        violet: { DEFAULT: '#7C3AED', soft: '#A78BFA', wash: '#F3EEFF' },
        aqua: { DEFAULT: '#06B6D4', wash: '#E6FAFD' },
        signal: { DEFAULT: '#10B981', wash: '#E7F8F1' },
        sun: { DEFAULT: '#F59E0B', wash: '#FFF6E5' },
        rose: { DEFAULT: '#F43F5E', wash: '#FFEDF0' },
        cat: { web: '#0EA5E9', make: '#8B5CF6', n8n: '#10B981', design: '#F43F5E' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['clamp(2.75rem, 7.2vw, 5.6rem)', { lineHeight: '0.98', letterSpacing: '-0.045em' }],
        'display-xl': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(2.1rem, 4.4vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.035em' }],
        'display-md': ['clamp(1.6rem, 3vw, 2.4rem)', { lineHeight: '1.12', letterSpacing: '-0.03em' }],
      },
      maxWidth: { prose: '68ch' },
      boxShadow: {
        soft: '0 1px 2px rgba(11,17,38,0.04), 0 8px 24px -12px rgba(11,17,38,0.12)',
        lift: '0 2px 4px rgba(11,17,38,0.04), 0 24px 48px -20px rgba(47,91,255,0.35)',
        glow: '0 10px 40px -10px rgba(47,91,255,0.55)',
      },
    },
  },
  plugins: [],
} satisfies Config;
