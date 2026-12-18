import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' }, screens: { '2xl': '1180px' } },
    extend: {
      colors: {
        paper: '#FFFFFF',
        mist: '#F4F6F9',
        ink: '#15171C',
        slate: { DEFAULT: '#596070', soft: '#7A8190' },
        line: '#E2E6EC',
        cobalt: { DEFAULT: '#2647D9', deep: '#1B33A6', wash: '#EEF2FF' },
        signal: { DEFAULT: '#0E9F6E', wash: '#E7F6F0' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.6rem, 6vw, 4.75rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(2.1rem, 4.2vw, 3.25rem)', { lineHeight: '1.06', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(1.5rem, 2.6vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
      maxWidth: { prose: '68ch' },
      keyframes: {
        travel: { '0%': { offsetDistance: '0%', opacity: '0' }, '8%': { opacity: '1' }, '92%': { opacity: '1' }, '100%': { offsetDistance: '100%', opacity: '0' } },
        lit: { '0%, 100%': { boxShadow: '0 0 0 0 rgba(14,159,110,0)' }, '50%': { boxShadow: '0 0 0 6px rgba(14,159,110,0.14)' } },
      },
    },
  },
  plugins: [],
} satisfies Config;
