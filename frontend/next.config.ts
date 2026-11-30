import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH !== undefined
  ? process.env.NEXT_PUBLIC_BASE_PATH
  : '/us/state-eitcs-ctcs';

const PUBLIC_URL = 'https://www.policyengine.org/us/state-eitcs-ctcs';
const directVisit = [
  {
    type: 'header' as const,
    key: 'x-forwarded-host',
    value: 'us-state-eitcs-ctcs\\.vercel\\.app',
  },
];

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async redirects() {
    return [
      // The host root is outside the base path.
      { source: '/', basePath: false, has: directVisit, destination: PUBLIC_URL, permanent: true },
      // Match the bare base path before the catch-all to avoid a trailing-slash hop.
      { source: '/', has: directVisit, destination: PUBLIC_URL, permanent: true },
      { source: '/:path*', has: directVisit, destination: `${PUBLIC_URL}/:path*`, permanent: true },
    ];
  },
  // Pin the workspace root so Turbopack does not silently pick up a stray
  // lockfile from a parent directory during local development or CI.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
