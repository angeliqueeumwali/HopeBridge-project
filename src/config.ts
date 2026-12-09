export const config = {
  companyName: 'HopeBridge Residential Care LLC',
  domain: 'hopebridge-project-omega.vercel.app',
  phone: '+1 (801) 897-2097',
  email: 'jackson.tumukunde25@gmail.com',
  address: '27 East Night Heron Cove, Unit A, Saratoga Springs, UT 84045',
  location: 'Saratoga Springs, Utah County, Utah',
  donationUrl: '',
  social: { facebook: '', instagram: '', linkedin: '' },
  serviceCities: [
    'Saratoga Springs (Primary Area)',
    'Lehi',
    'Eagle Mountain',
    'American Fork',
    'Pleasant Grove',
    'Orem',
    'Provo',
  ],
  team: [] as { name: string; role: string }[],
  caregiverJobDetails: [
    'Support adults with intellectual and developmental disabilities in daily living and community activities',
    'Flexible full-time and part-time schedules in Saratoga Springs and surrounding Utah County communities',
    'Paid training, supportive team environment, and meaningful career growth',
  ],
};

export const TO_BE_ADDED = 'Available upon request';

export const SERVICES = [
  {
    id: 'residential-support',
    title: 'Residential Support Services',
    keywords: 'home housing living skills daily care residential support',
    text: 'A safe, nurturing environment where individuals with intellectual and developmental disabilities thrive, build daily living skills, and live independently.',
    image: '/images/service-1.jpg',
    hero: '/images/hero-1.jpg',
  },
  {
    id: 'day-program',
    title: 'Day Program Services',
    keywords: 'educational day program learning personal growth structured activities',
    text: 'Structured educational and skill-building programs providing meaningful opportunities for learning, socialization, and personal growth.',
    image: '/images/service-2.jpg',
    hero: '/images/hero-2.jpg',
  },
  {
    id: 'respite-care',
    title: 'Respite Care Services',
    keywords: 'family relief short term break caregiver respite care',
    text: 'Temporary, reliable relief for family caregivers while ensuring compassionate, uninterrupted quality care for individuals.',
    image: '/images/service-3.jpg',
    hero: '/images/hero-3.jpg',
  },
  {
    id: 'supported-employment',
    title: 'Supported Employment',
    keywords: 'job career work coaching resume interview supported employment',
    text: 'Person-centered job coaching, resume preparation, and workplace mentoring that help individuals find and maintain meaningful employment in their communities.',
    image: '/images/service-6.jpg',
    hero: '/images/hero-2.jpg',
  },
  {
    id: 'host-homes',
    title: 'Host Homes',
    keywords: 'family living home inclusion independence host homes',
    text: 'A caring, family-oriented living arrangement that promotes inclusion, stability, and independence in a welcoming home setting.',
    image: '/images/service-7.jpg',
    hero: '/images/hero-1.jpg',
  },
  {
    id: 'community-based',
    title: 'Community Based Services',
    keywords: 'community outings activities social integration inclusion',
    text: 'Individualized support that facilitates active participation in community activities, recreation, and meaningful social integration.',
    image: '/images/service-4.jpg',
    hero: '/images/hero-4.jpg',
  },
  {
    id: 'transportation',
    title: 'Transportation Services',
    keywords: 'transportation rides appointments errands travel transit',
    text: 'Safe, reliable transportation ensuring individuals can access essential services, appointments, employment, and participate fully in their communities.',
    image: '/images/service-5.jpg',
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
  'We proudly serve Utah County, with our primary focus in Saratoga Springs and surrounding Utah County communities.';

