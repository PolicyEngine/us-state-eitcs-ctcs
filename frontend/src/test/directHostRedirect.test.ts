import { expect, it } from 'vitest';
import nextConfig from '../../next.config';

it('redirects only the production Vercel forwarded host to the public URL', async () => {
  const publicUrl = 'https://www.policyengine.org/us/state-eitcs-ctcs';
  const has = [
    {
      type: 'header',
      key: 'x-forwarded-host',
      value: 'us-state-eitcs-ctcs\\.vercel\\.app',
    },
  ];

  expect(await nextConfig.redirects?.()).toStrictEqual([
    { source: '/', basePath: false, has, destination: publicUrl, permanent: true },
    { source: '/', has, destination: publicUrl, permanent: true },
    { source: '/:path*', has, destination: `${publicUrl}/:path*`, permanent: true },
  ]);
});
