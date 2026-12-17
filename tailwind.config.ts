import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111c2d', navy: '#0e1725', navy2: '#13213a', paper: '#f5f3ef', paper2: '#f1efe9',
        indigo: { DEFAULT: '#5E5AD1', soft: '#a0afee', pale: '#afbcf1' },
      },
      fontFamily: { sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'], mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'] },
      maxWidth: { page: '1240px' },
    },
  },
  plugins: [],
} satisfies Config;
