export type Vertical = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  serviceType: string;
  short: string;
  headline: string;
  intro: string;
  installs: string[];
  forWhom: string;
  stat?: { value: string; label: string };
  hero: string;
  gallery: string[];
  chip: string;
  story?: string;
};

export const verticals: Vertical[] = [
  {
    slug: 'health',
    seoTitle: 'Solar power for health centres in Northeast India',
    seoDescription: 'Solar systems for PHCs, CHCs and hospitals in Assam, Meghalaya and across Northeast India: reliable power for lighting, vaccine fridges and medical equipment.',
    serviceType: 'Solar for health centres',
    name: 'Health',
    short: 'Reliable power for health centres, so care does not stop when the grid does.',
    headline: 'Solar power that keeps health centres running',
    intro:
      'In many remote parts of the Northeast, health centres lose power for hours at a time. ERES solarises health facilities so lights, vaccine and medicine fridges and medical equipment keep working, day and night.',
    installs: [
      'Solar systems for health centres, clinics and hospitals',
      'Power for lighting, refrigeration of vaccines and medicines, and diagnostics',
      'Power for essential medical equipment',
      'Training for staff at handover, and maintenance after',
    ],
    forWhom: 'Government health departments, health facilities, NGOs and CSR foundations.',
    stat: { value: '1,000+', label: 'health facilities solarised' },
    hero: 'health-09',
    gallery: ['health-04', 'health-03', 'health-06', 'health-08', 'health-10', 'health-02', 'health-07', 'health-05'],
    chip: 'var(--v-health)',
    story: 'ichamati-chc',
  },
  {
    slug: 'education',
    seoTitle: 'Solar for schools and smart classrooms in Northeast India',
    seoDescription: 'Solar power for rural schools, libraries and Anganwadi centres in Northeast India, including solar smart classrooms, lights, fans and computer labs.',
    serviceType: 'Solar for schools',
    name: 'Education',
    short: 'Light, fans and digital classrooms for rural schools.',
    headline: 'Solar power for schools and learning',
    intro:
      'Reliable electricity changes what a rural school can offer. ERES solarises schools, libraries and Anganwadi centres, and powers digital classrooms and computer labs.',
    installs: [
      'Solar systems for schools, libraries and Anganwadi centres',
      'Solar-powered smart classrooms and computer labs',
      'Reliable power for lights, fans and learning equipment',
    ],
    forWhom: 'Education departments, schools, NGOs and CSR foundations.',
    stat: { value: '242', label: 'educational institutions electrified' },
    hero: 'education-06',
    gallery: ['education-05', 'education-01', 'education-02', 'education-07', 'education-09', 'education-03', 'education-08'],
    chip: 'var(--v-education)',
    story: 'haite-memorial-school',
  },
  {
    slug: 'lighting',
    seoTitle: 'Solar home lighting and street lights in Northeast India',
    seoDescription: 'Solar home lighting systems, solar street lights and community lighting for remote villages in Assam, Meghalaya and across Northeast India.',
    serviceType: 'Solar home and street lighting',
    name: 'Home and community lighting',
    short: 'Solar lights for homes, streets and village spaces.',
    headline: 'Light for homes, streets and villages',
    intro:
      'For families in remote and underserved places, a reliable light means children can study, work can continue after dark and village paths are safer. ERES installs home lighting systems, street lights and community lighting.',
    installs: [
      'Solar home lighting systems',
      'Solar street lights for roads, schools, health centres and farms',
      'Community lighting for shared spaces and institutions',
    ],
    forWhom: 'Government programmes, NGOs, CSR foundations, institutions and households.',
    stat: { value: '500', label: 'home solar systems installed' },
    hero: 'lighting-06',
    gallery: ['lighting-02', 'lighting-09', 'lighting-07', 'lighting-08', 'lighting-01'],
    chip: 'var(--v-lighting)',
    story: 'ashadeep-udayan',
  },
  {
    slug: 'disaster-resilience',
    seoTitle: 'Solar lighting for floods, relief camps and rescue boats',
    seoDescription: 'Solar lighting for flood-prone communities, relief camps and rescue boats in Northeast India, so response and recovery continue when the grid is down.',
    serviceType: 'Solar for disaster resilience',
    name: 'Disaster resilience',
    short: 'Solar lighting for floods, relief camps and rescue boats.',
    headline: 'Power for when disaster strikes',
    intro:
      'Floods are a fact of life in parts of the Northeast. ERES provides solar lighting for flood-prone communities, relief camps and rescue boats, so people can respond and recover when the grid is down.',
    installs: [
      'Solar lighting for rescue boats and emergency response',
      'Solar lighting for relief camps',
      'Solar lighting for flood-prone and disaster-affected communities',
      'Support for community preparedness',
    ],
    forWhom: 'Government departments, NGOs and CSR foundations.',
    hero: 'disaster-04',
    gallery: ['disaster-09', 'disaster-01', 'disaster-03', 'disaster-07', 'disaster-05', 'disaster-08'],
    chip: 'var(--v-disaster)',
  },
  {
    slug: 'livelihoods',
    seoTitle: 'Solar livelihood solutions for rural enterprises in Assam',
    seoDescription: 'Solar productive-use machines for farmers, SHGs and rural entrepreneurs in Assam and Northeast India, with help on subsidies and loans.',
    serviceType: 'Solar for livelihoods',
    name: 'Livelihoods',
    short: 'Solar machines that help rural entrepreneurs earn more.',
    headline: 'Solar machines for village enterprises',
    intro:
      'Rice hullers, sewing and spinning machines, power hammers, pumps and more, all running on solar. ERES helps rural entrepreneurs, farmers and women-led enterprises reduce hard manual work, produce more and earn more, and helps them find subsidies and loans.',
    installs: [
      'Solar productive-use machines for farming, food processing, textiles and crafts',
      'Help with subsidies, loans and gap funding',
      'Training to run and look after the machines',
      'After-sales service and maintenance',
    ],
    forWhom: 'Rural entrepreneurs, farmers, SHGs, FPOs, cooperatives, livelihood missions and development partners.',
    stat: { value: '486', label: 'livelihood solutions supported' },
    hero: 'livelihood-03',
    gallery: ['livelihood-07', 'livelihood-15', 'livelihood-13', 'livelihood-10', 'livelihood-08', 'livelihood-16', 'livelihood-05', 'livelihood-11'],
    chip: 'var(--v-livelihoods)',
    story: 'mintu-dutta-jorhat',
  },
];

export const bySlug = (slug: string) => verticals.find((v) => v.slug === slug);
