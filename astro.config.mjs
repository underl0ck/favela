import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://favelahacker.com.br',
  integrations: [tailwind()],
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
