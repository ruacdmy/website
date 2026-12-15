import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'ruacdmy-website',
    domains: ['ruacdmy.org'],
    compatibilityDate: '2026-12-15',
  },
});
