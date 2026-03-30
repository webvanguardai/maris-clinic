import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Maris Clinic — warm Brazilian premium palette
        gold: '#C4845A',
        'gold-light': '#D9A07D',
        'gold-dark': '#A0653A',
        bg: '#0C0A09',
        surface: '#141210',
        'off-white': '#111009',
        'text-primary': '#F5F0EB',
        'text-secondary': '#9A8A78',
        border: '#2A2420',
        // Aliases
        'rose-gold': '#C4845A',
        'rose-gold-light': '#D9A07D',
        'rose-gold-dark': '#A0653A',
        charcoal: '#0C0A09',
        'charcoal-soft': '#2A2420',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config
