export const dynamic = 'force-static';

/**
 * @returns {import('next').MetadataRoute.Robots}
 */
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    }
  };
}
