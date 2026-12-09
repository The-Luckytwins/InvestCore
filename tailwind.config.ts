import type { Config } from 'tailwindcss';
import baseConfig from './vendor/visaflow/config/tailwind.config';

const config: Config = {
  ...baseConfig,
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
    './vendor/visaflow/ui/**/*.{js,ts,jsx,tsx}',
    './vendor/visaflow/config/**/*.{js,ts}',
  ],
};

export default config;
