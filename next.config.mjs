import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.js');

/*
 * STATIC_EXPORT=true builds plain files into /out for GitHub Pages (see
 * .github/workflows/deploy.yml). Otherwise the site runs as a normal Next app.
 */
const isStaticExport = process.env.STATIC_EXPORT === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = isStaticExport
  ? {
      output: 'export',
      trailingSlash: true,
      basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
      images: { unoptimized: true }
    }
  : {};

export default withNextIntl(nextConfig);
