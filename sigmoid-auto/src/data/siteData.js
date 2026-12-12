// ============================================================
// NAVIGATION & FOOTER LINKS
// Content sections (services, blog, team, etc.) are served by
// the FastAPI backend via src/api/hooks.js.
// ============================================================

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Team', href: '#team' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_LINKS = {
  Company: [
    { label: 'About Us', href: '#about', type: 'scroll' },
    { label: 'Team', href: '#team', type: 'scroll' },
    { label: 'Careers', href: '/careers', type: 'route' },
    { label: 'Blog', href: '/blog', type: 'route' },
  ],
  Services: [
    { label: 'Custom Software & Web', href: '#services', type: 'scroll' },
    { label: 'Mobile Apps', href: '#services', type: 'scroll' },
    { label: 'Cloud Solutions', href: '#services', type: 'scroll' },
    { label: 'Data Analytics', href: '#services', type: 'scroll' },
    { label: 'AI & Automation', href: '#services', type: 'scroll' },
    { label: 'Conversational AI', href: '#services', type: 'scroll' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy', type: 'route' },
    { label: 'Terms of Service', href: '/terms', type: 'route' },
    { label: 'Contact Us', href: '#contact', type: 'scroll' },
  ],
};
