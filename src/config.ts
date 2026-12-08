// ======================================================================
// CLIENT DETAILS: the ONE place to fill in information about the client.
// Leave "" or [] until the client gives you the real details.
// Nothing here is invented. Empty values show as "To be added" on the site.
// ======================================================================

export const config = {
  companyName: 'HopeBridge Residential Care LLC',
  domain: 'hopebridgeresidentialcare.com',

  // Contact details (to be added)
  phone: '+1 (801) 897-2097',
  email: '', // When set, the Caregiver application opens a prefilled email to this address.
  address: '',
  location: 'Utah',

  // Social links (to be added), full links such as https://...
  social: { facebook: '', instagram: '', linkedin: '' },

  // Service cities in Utah (to be added), for example: ['City name', 'City name']
  serviceCities: [] as string[],

  // Team members (to be added), for example: [{ name: 'Full name', role: 'Job title' }]
  team: [] as { name: string; role: string }[],

  // Caregiver job details (to be added), one line per item
  caregiverJobDetails: [] as string[],
};

export const TO_BE_ADDED = 'To be added';

export const SERVICES = [
  {
    title: 'Residential Habilitation Support',
    text: 'Support that helps people build and practice everyday living skills in a home setting.',
    image: '/images/service-1.jpg',
    hero: '/images/hero-1.jpg',
  },
  {
    title: 'Employment Support Services',
    text: 'Support for people who want to prepare for, find or keep a job.',
    image: '/images/service-2.jpg',
    hero: '/images/hero-2.jpg',
  },
  {
    title: 'Respite Services',
    text: 'Short-term care that gives family caregivers a well-deserved break.',
    image: '/images/service-3.jpg',
    hero: '/images/hero-3.jpg',
  },
  {
    title: 'Supported Living Services',
    text: 'Support for people who want to live in their own home and take part in their community.',
    image: '/images/service-4.jpg',
    hero: '/images/hero-4.jpg',
  },
];

export const NAV_LINKS: { label: string; id: string }[] = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'Careers', id: 'careers' },
  { label: 'Our Team', id: 'team' },
  { label: 'Where We Work', id: 'where' },
  { label: 'Contact', id: 'contact' },
];

export const RELOCATION_NOTE =
  'Direct care services are currently available to Utah residents. Families outside Utah who are considering relocating are welcome to reach out for guidance.';
