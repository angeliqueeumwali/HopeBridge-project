export const config = {
  companyName: 'HopeBridge Residential Care LLC',
  domain: 'hopebridge-project-omega.vercel.app',
  phone: '+1 (801) 897-2097',
  additionalPhone: '+1 (385) 205-6770',
  email: 'hopebridgeresidentialcare@gmail.com',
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
    title: 'Residential Habilitation Supports',
    keywords: 'home housing living skills daily care residential habilitation support',
    text: 'A safe, nurturing home environment where individuals with intellectual and developmental disabilities build daily living skills, confidence, and independence.',
    details: 'Our Residential Habilitation Supports provide 24/7 or scheduled person-centered care in a welcoming, home-like environment. Our trained staff assist individuals with daily living routines—including meal preparation, personal hygiene, medication reminders, household management, budgeting, and social skill development—while respecting personal choice, dignity, and individual goals.',
    image: '/images/service-1.jpg',
    hero: '/images/hero-1.jpg',
  },
  {
    id: 'supported-employment',
    title: 'Supported Employment (Group & Co-Worker)',
    keywords: 'job career work coaching group co-worker supported employment',
    text: 'Individualized and group job coaching, co-worker mentoring, and workplace support helping individuals find and thrive in meaningful community employment.',
    details: 'Our Supported Employment program empowers adults to build rewarding careers through both small-group employment settings and integrated co-worker support models. We assist with career discovery, resume building, interview preparation, on-the-job task training, workplace communication, and ongoing co-worker/job-coach mentoring so every individual succeeds at work.',
    image: '/images/service-6.jpg',
    hero: '/images/hero-2.jpg',
  },
  {
    id: 'supported-living',
    title: 'Supported Living Services',
    keywords: 'supported living independent community outings social integration',
    text: 'Tailored in-home and community-based assistance designed to help adults live independently in their own homes while staying active and connected.',
    details: 'Supported Living Services give individuals the flexibility to live in their own apartment or home with customized staff support. From grocery shopping, appointment scheduling, and healthy living habits to community recreation and building friendships, we adapt our level of support as each person grows in independence.',
    image: '/images/service-4.jpg',
    hero: '/images/hero-4.jpg',
  },
  {
    id: 'respite-care',
    title: 'Respite Care Services',
    keywords: 'family relief short term break caregiver respite care',
    text: 'Reliable, compassionate short-term care that gives family caregivers peace of mind and a well-deserved break while ensuring quality support.',
    details: 'Caring for a loved one is deeply rewarding, and families occasionally need time to rest, travel, or manage personal commitments. Our Respite Care Services offer flexible short-term or planned relief—in-home or in a supportive residential setting—ensuring your loved one receives attentive, engaging, and safe care while primary caregivers recharge.',
    image: '/images/service-3.jpg',
    hero: '/images/hero-3.jpg',
  },
  {
    id: 'day-program',
    title: 'Day Program Services',
    keywords: 'educational day program learning personal growth structured activities',
    text: 'Structured educational and skill-building programs providing meaningful opportunities for learning, creativity, and personal growth.',
    details: 'Our Day Program Services offer engaging weekday activities focused on life skills, communication, arts and crafts, fitness, and community exploration. Participants build lasting friendships and confidence in a supportive, structured group setting.',
    image: '/images/service-2.jpg',
    hero: '/images/hero-2.jpg',
  },
  {
    id: 'host-homes',
    title: 'Host Homes',
    keywords: 'family living home inclusion independence host homes',
    text: 'A caring, family-oriented living arrangement that promotes inclusion, stability, and independence in a welcoming private home.',
    details: 'Host Homes match individuals with carefully screened, compassionate host families who provide a warm, supportive household. Individuals become an active part of family and neighborhood life while receiving personalized daily guidance and encouragement.',
    image: '/images/service-7.jpg',
    hero: '/images/hero-1.jpg',
  },
  {
    id: 'transportation',
    title: 'Transportation Services',
    keywords: 'transportation rides appointments errands travel transit',
    text: 'Safe, reliable transportation ensuring individuals can access essential services, work, appointments, and participate in their communities.',
    details: 'Our Transportation Services help remove mobility barriers by providing dependable, door-to-door rides to medical appointments, workplaces, day programs, grocery stores, and community events—helping individuals stay independent and connected.',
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
  'We primarily serve individuals and families in Utah County—centered in Saratoga Springs—and welcome inquiries from across the state of Utah.';
