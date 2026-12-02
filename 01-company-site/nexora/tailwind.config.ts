import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#101827', // main background
        surface: '#172235', // secondary background
        gold: '#C6A46A', // accent
        ink: '#F5F5F5', // main text
        muted: '#9BA8BA', // secondary text
      },
    },
  },
  plugins: [],
};

export default config;
