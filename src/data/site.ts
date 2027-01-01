// Site-wide settings. Change `statusLine` only when legal status actually changes.
export const site = {
  name: 'Bernal Field Works',
  mission: 'Turning complex systems into practical solutions.',
  statusLine: 'Bernal Field Works LLC, a Florida limited liability company.',
  // Publish the address only after an inbound and outbound delivery test (launch gate).
  contactEmail: { user: 'hello', domain: 'bernalfieldworks.com' },
  contactVerified: true,
  founderSite: 'https://josephbernal.com',
  // Public site. Set to true to bring back the preview banner and noindex.
  preview: false,
  year: 2027,
  copyrightHolder: 'Bernal Field Works LLC',
};

export const nav = [
  { href: '/projects/', label: 'Projects' },
  { href: '/services/', label: 'Services' },
  { href: '/approach/', label: 'Approach' },
  { href: '/transparency/', label: 'Transparency' },
  { href: '/updates/', label: 'Updates' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
