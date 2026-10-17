import type { NextConfig } from 'next';

// GitHub Pages serves project sites from /<repo>; the Pages workflow passes that
// path in. Local builds leave it empty so the site runs from the root.
const basePath = process.env.PAGES_BASE_PATH ?? '';

const config: NextConfig = {
  output: 'export',
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;
