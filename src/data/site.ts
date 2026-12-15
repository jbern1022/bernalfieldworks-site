// Site-wide settings. Change `statusLine` only when legal status actually changes.
export const site = {
  name: 'Bernal Field Works',
  mission: 'Turning complex systems into practical solutions.',
  statusLine: 'Independent venture founded by Joseph Bernal.',
  // Publish the address only after an inbound and outbound delivery test (launch gate).
  contactEmail: { user: 'hello', domain: 'bernalfieldworks.com' },
  contactVerified: false,
  founderSite: 'https://josephbernal.com',
  // Private preview: keep crawlers out until the launch review approves publication.
  preview: true,
  year: 2026,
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
