import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#211f1c',
        paper: '#f7f4ee',
        sand: '#d5c7b5',
      },
    },
  },
  plugins: [],
};

export default config;
