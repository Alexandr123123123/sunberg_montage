/**
 * Site-wide configuration.
 */
export const SITE_CONFIG = {
  name: 'SANBERG',
  tagline: 'ELECTRICAL SOLUTIONS',
  defaultLocale: 'nl',
  locales: ['nl', 'fr'],
  country: 'BE',
  email: 'info@sanberg.be',
  phone: '+32 473 36 68 81',
  phoneHref: 'tel:+32473366881',
  // TODO: placeholder address, replace with the real one.
  address: {
    street: 'Voorbeeldstraat 1',
    city: '1000 Brussel'
  },
  // TODO: fill in the profile URLs. Icons without a URL are shown but not clickable.
  socials: [
    { name: /** @type {const} */ ('facebook'), label: 'Facebook', href: '' },
    { name: /** @type {const} */ ('linkedin'), label: 'LinkedIn', href: '' },
    { name: /** @type {const} */ ('instagram'), label: 'Instagram', href: '' },
    { name: /** @type {const} */ ('whatsapp'), label: 'WhatsApp', href: '' },
    { name: /** @type {const} */ ('youtube'), label: 'YouTube', href: '' }
  ]
};
