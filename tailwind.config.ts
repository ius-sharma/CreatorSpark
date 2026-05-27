import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        luxury: {
          black: '#090807',
          charcoal: '#12100E',
          surface: '#1A1714',
          border: '#2A2520',
          'border-light': '#3A342D',
        },
        brand: {
          orange: '#FF5E00',
          'orange-light': '#FF7A2E',
          'orange-dark': '#CC4B00',
          gold: '#D4AF37',
          'gold-light': '#FFB800',
          'gold-dark': '#B8960A',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#E8E6E3',
          muted: '#A09A92',
          subtle: '#6B6560',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255, 94, 0, 0.15), 0 24px 60px rgba(9, 8, 7, 0.6)',
        'glow-gold':
          '0 0 0 1px rgba(212, 175, 55, 0.15), 0 24px 60px rgba(9, 8, 7, 0.6)',
        'glow-sm': '0 0 20px rgba(255, 94, 0, 0.12)',
        'card-hover':
          '0 0 0 1px rgba(255, 94, 0, 0.3), 0 20px 50px rgba(9, 8, 7, 0.5)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255, 94, 0, 0.12), rgba(212, 175, 55, 0.06) 50%, transparent 80%)',
        'hero-radial-bottom':
          'radial-gradient(ellipse 60% 40% at 50% 110%, rgba(255, 94, 0, 0.08), transparent 70%)',
        'card-gradient':
          'linear-gradient(135deg, rgba(255, 94, 0, 0.06), rgba(212, 175, 55, 0.03) 50%, transparent)',
        'cta-gradient':
          'linear-gradient(135deg, #FF5E00 0%, #D4AF37 100%)',
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        timeless: ['var(--font-timeless)', 'serif'],
        lora: ['var(--font-lora)', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.7s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'shimmer': 'shimmer 2.5s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 94, 0, 0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 94, 0, 0.25)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
