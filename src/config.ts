export const config = {
  companyName: 'HopeBridge Residential Care LLC',
  domain: 'hopebridge-project-omega.vercel.app',
  phone: '+1 (801) 897-2097',
  email: 'jackson.tumukunde25@gmail.com',
  address: '27 East Night Heron Cove, Unit A, Saratoga Springs, UT 84045',
  location: 'Saratoga Springs, Utah',
  donationUrl: '',
  social: { facebook: '', instagram: '', linkedin: '' },
  serviceCities: ['Saratoga Springs', 'Lehi', 'American Fork', 'Orem', 'Provo', 'Salt Lake City'],
  team: [] as { name: string; role: string }[],
  caregiverJobDetails: [
    'Support adults with intellectual and developmental disabilities in daily living and community activities',
    'Flexible full-time and part-time schedules in Saratoga Springs and surrounding Utah communities',
    'Paid training, supportive team environment, and meaningful career growth',
  ],
};

export const TO_BE_ADDED = 'Available upon request';

export const SERVICES = [
  {
    title: 'Residential Habilitation Support',
    keywords: 'home housing living skills daily care residential support',
    text: 'A safe, nurturing home environment where individuals with intellectual and developmental disabilities build daily living skills, confidence, and independence.',
    image: '/images/service-1.jpg',
    hero: '/images/hero-1.jpg',
  },
  {
    title: 'Employment Support Services',
    keywords: 'job career work coaching resume interview supported employment',
    text: 'Person-centered job coaching, resume preparation, and workplace mentoring that empower individuals to find and keep meaningful jobs in their communities.',
    image: '/images/service-2.jpg',
    hero: '/images/hero-2.jpg',
  },
  {
    title: 'Respite Services',
    keywords: 'family relief short term break caregiver respite care',
    text: 'Reliable, compassionate short-term care that gives family caregivers peace of mind and a well-deserved break while ensuring uninterrupted quality support.',
    image: '/images/service-3.jpg',
    hero: '/images/hero-3.jpg',
  },
  {
    title: 'Supported Living Services',
    keywords: 'independent community outings transportation social integration supported living',
    text: 'Individualized in-home and community-based support designed to help adults live independently, stay connected, and participate fully in community life.',
    image: '/images/service-4.jpg',
    hero: '/images/hero-4.jpg',
  },
];

export const NAV_LINKS: { label: string; id: string }[] = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'commitment' },
  { label: 'Services', id: 'services' },
  { label: 'Join Our Team', id: 'careers' },
  { label: 'Donate', id: 'donate' },
  { label: 'Contact', id: 'contact' },
];

export const RELOCATION_NOTE =
  'Direct care services are currently available to Utah residents. Families outside Utah who are considering relocating are welcome to reach out for guidance.';
