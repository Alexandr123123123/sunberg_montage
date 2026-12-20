export const dynamic = 'force-static';

/**
 * @returns {import('next').MetadataRoute.Sitemap}
 */
export default function sitemap() {
  return [
    {
      url: 'https://sunberg.be/nl',
      lastModified: new Date()
    },
    {
      url: 'https://sunberg.be/fr',
      lastModified: new Date()
    }
  ];
}
