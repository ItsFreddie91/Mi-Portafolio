// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://itsfreddie91.github.io',
  base: '/Mi-Portafolio',
  vite: {
    plugins: [tailwindcss()]
  }
});