export type Story = {
  slug: string;
  vertical: string;
  title: string;
  summary: string;
  place: string;
  system?: string;
  photo: string;
  facts: { value: string; label: string }[];
  body: string[];
  quote?: { text: string; by: string };
  source: string;
};

export const stories: Story[] = [
  {
    slug: 'mintu-dutta-jorhat',
    vertical: 'livelihoods',
    title: 'From ten knives a day to seventy',
    summary: 'A blacksmith in Jorhat put in a solar system and a power hammer in 2019. His workshop, and his neighbours, have not looked back.',
    place: 'Karanga, Jorhat, Assam',
    system: 'Solar system with power hammer',
    photo: 'livelihood-13',
    facts: [
      { value: '~10 → ~70', label: 'knives made a day' },
      { value: '3 → 6', label: 'people working in the workshop' },
      { value: '20–30', label: 'other knife-makers use his machines every day' },
    ],
    body: [
      'Mintu Dutta has always made knives. Before 2019, every one of them was made by hand. He wanted a power hammer, but the grid supply in his area was never steady enough to run one.',
      'In 2019 he installed a solar system and brought in a power hammer. With steady power, the hammer runs properly. Where he and about three men once made around ten knives a day, his workshop now makes around seventy, with six people working.',
      'The earning on each knife has fallen, from about fifty rupees to about thirty, but he makes so many more that it does not matter. And the machines do not only serve him. Every day, twenty to thirty other knife-makers come to rough and sharpen their pieces on his equipment, because they do not have it themselves.',
      'Running the hammer on grid power, he says, would cost about half as much again, and it would still stop every time the power went.',
    ],
    quote: { text: 'The solar is what made all of it possible.', by: 'Mintu Dutta, Karanga, Jorhat' },
    source: 'Upaya Social Ventures and Social Lens, ClimaFii Alliance impact assessment, 2026',
  },
  {
    slug: 'ichamati-chc',
    vertical: 'health',
    title: 'A health centre that never has to close',
    summary: 'A 5 kW solar system means Ichamati Community Health Centre in East Garo Hills can now run 24 hours a day.',
    place: 'Ichamati, East Garo Hills, Meghalaya',
    system: '5 kW solar system',
    photo: 'health-04',
    facts: [
      { value: '5 kW', label: 'solar system' },
      { value: '24 hours', label: 'a day of health services' },
      { value: '4', label: 'primary health centres refer patients here' },
    ],
    body: [
      'Ichamati Community Health Centre sits on a small hill near Ichamati Bazar in East Garo Hills. It is the referral centre for four primary health centres, with obstetric care, specialist consultations, wards, an operation theatre, X-ray, a laboratory and labour rooms.',
      'But the power supply was erratic. Outages disrupted services and put patients at risk.',
      'ERES installed a 5 kW solar system. It now powers lighting, the refrigeration of vaccines and medicines, and medical equipment.',
      'Since then the centre has been able to run 24 hours a day. Staff can care for patients reliably, and people from nearby villages no longer have to travel to distant towns for simple procedures.',
    ],
    source: 'ERES case study: Ichamati CHC, Meghalaya',
  },
  {
    slug: 'haite-memorial-school',
    vertical: 'education',
    title: 'A smart classroom in a village cut off by the monsoon',
    summary: 'Haite Memorial Friendship School in Dima Hasao now runs fully on solar, including a smart classroom.',
    place: 'Mualdam, Dima Hasao, Assam',
    system: '4 DC systems and a 2 kW inverter system',
    photo: 'education-01',
    facts: [
      { value: '6', label: 'villages send children to the school' },
      { value: '2 kW', label: 'inverter system, plus 4 DC systems' },
      { value: 'Classes 5–7', label: 'learn English, maths and science on the smart screen' },
    ],
    body: [
      'Mualdam is a small, remote village of about 350 people in Dima Hasao. Most families farm, growing ginger, sugar cane and turmeric. In the monsoon, broken roads cut the village off, and electricity is unreliable.',
      'Haite Memorial Friendship School was set up in 2017. Its students come from six nearby villages, mostly from families with little money.',
      'Getting materials to the site through the rain was the hardest part of the job. ERES installed four DC systems and a 2 kW inverter-based system. The school now runs completely on solar energy.',
      'That includes a smart classroom: a wall-mounted screen with an Android device, loaded with lessons in English, mathematics and science for classes 5, 6 and 7. It brings the children closer to the kind of learning city schools take for granted.',
    ],
    source: 'ERES case study: Haite Memorial Friendship School, Assam',
  },
  {
    slug: 'ashadeep-udayan',
    vertical: 'lighting',
    title: 'Steady power for a home of care',
    summary: 'A 2 kW hybrid solar system gives Udayan, a rehabilitation centre near Boko, reliable power after dark.',
    place: 'Udayan, near Boko, Kamrup, Assam',
    system: '2 kW hybrid solar system',
    photo: 'lighting-09',
    facts: [
      { value: '2 kW', label: 'hybrid solar system' },
      { value: 'After dark', label: 'care and work can now continue' },
    ],
    body: [
      'Ashadeep is a mental health society that supports and rehabilitates people living with mental illness, including people who are homeless. Its centre Udayan, near Boko in rural Kamrup, is a home for men in rehabilitation.',
      'Because Udayan is on the outskirts, it faced frequent power cuts and severe voltage swings. After sunset, care became very hard, and staff could not do their work properly.',
      'After surveying high-risk institutions, ERES chose Udayan for a solar upgrade and installed a 2 kW hybrid solar system.',
      'The centre now has reliable electricity. Residents live in a safer, more comfortable place, and staff can manage care and paperwork even after dark.',
    ],
    source: 'ERES case study: Ashadeep, Assam',
  },
  {
    slug: 'payranga-eri-spinning',
    vertical: 'livelihoods',
    title: 'Spinning eri silk at home, on solar',
    summary: 'A solar spinning machine helped a weaver in the Payranga eri cluster cut her yarn costs and raise her peak-season earnings.',
    place: 'Payranga, near Boko, Assam',
    system: 'Solar-powered eri spinning machine',
    photo: 'livelihood-15',
    facts: [
      { value: '₹17,000 → ₹20,000', label: 'monthly earnings in the peak season' },
      { value: 'Half', label: 'of the yarn cost saved' },
      { value: '3–4 hours', label: 'of spinning a day at home' },
    ],
    body: [
      'Pabitra Rabha is a weaver in Payranga, an eri silk cluster about 80 km from Guwahati. She sells naturally dyed eri stoles and saris at exhibitions and directly to customers.',
      'In the peak season, from October to February, she used to spend about ₹2,800 for every kilo of yarn she bought, and made a profit of about ₹17,000 a month.',
      'A solar-powered spinning machine was set up in her home. Her sister-in-law, who already knew traditional hand spinning, now spins the weft yarn on it for three to four hours a day. Instead of buying yarn, the family buys cocoons, about ₹30 for 80.',
      'For the same number of stoles and saris, Pabitra now spends about half as much on production, and earns about ₹20,000 a month in the peak season. Her sister-in-law has an income-earning role in the family, and Pabitra has more time to weave, meet clients and attend exhibitions.',
    ],
    source: 'ERES case study: Payranga eri spinning machine',
  },
];

export const storyBySlug = (slug: string) => stories.find((s) => s.slug === slug);
