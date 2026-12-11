// Identity, contact and links shown in the header, footer and home page.
// Edit here; every page reads from this file.

export const profile = {
  name: 'Chitiphat Auvichien',
  initials: 'CA',
  position: 'M.Sc. Student in Chemistry',
  affiliation: 'Department of Chemistry, Chulalongkorn University',
  location: 'Bangkok, Thailand',
  // Split so the address never appears as plain text in the HTML (spam bots).
  email: { user: 'chitiphat.jame', domain: 'gmail.com' },
  description:
    'Chitiphat Auvichien — M.Sc. student in theoretical and computational chemistry at Chulalongkorn University.',
};

// true: ask search engines not to list the site (noindex on every page; robots.txt blocks the CV PDF).
// The owner wants the site unlisted while checking it (2026-12-11). Set to false to go public.
export const hideFromSearch = true;

// Set `url` to show a link; leave it empty to hide it.
export const links: { label: string; url: string }[] = [
  { label: 'GitHub', url: 'https://github.com/Chitiphat-Auvichien' },
  { label: 'LinkedIn', url: '' },
  { label: 'Google Scholar', url: '' },
];

// Main menu. Add { href: '/publications/', label: 'Publications' } after the first paper is published.
export const nav = [
  { href: '/', label: 'About' },
  { href: '/research/', label: 'Research' },
  { href: '/talks/', label: 'Talks' },
  { href: '/teaching/', label: 'Teaching' },
  { href: '/blog/', label: 'Blog' },
  { href: '/cv/', label: 'CV' },
];
