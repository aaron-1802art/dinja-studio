import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dinja-bg': '#f8f7f5',
        'dinja-card': '#f0eeeb',
        'dinja-text': '#1a1a1a',
        'dinja-dim': '#555555',
        'dinja-muted': '#999999',
        'dinja-accent': '#b8956a',
        'dinja-border': '#e8e6e3',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'preloader-fill': 'preloaderFill 2s ease-in-out forwards',
        'spin-slow': 'spin 2s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        preloaderFill: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
