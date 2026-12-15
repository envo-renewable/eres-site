export const site = {
  name: 'ERES',
  legalName: 'Envo Renewable Energy Services Pvt. Ltd.',
  url: 'https://www.eres.co.in',
  founded: 2018,
  description:
    'ERES designs, installs and maintains decentralised solar systems for health centres, schools, homes and rural enterprises across Northeast India.',
  phone: '+91 78961 77142',
  phoneHref: 'tel:+917896177142',
  whatsapp: '917896177142',
  email: 'info@eres.co.in',
  address: {
    line1: 'H.No. 9, Bye-lane 2, Jayanagar',
    line2: 'Six Mile, Guwahati',
    region: 'Assam',
    postcode: '781022',
  },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jayanagar+Six+Mile+Guwahati+781022',
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/EnvoRenewableEnergyServicesPvtLtd' },
    { name: 'Instagram', href: 'https://www.instagram.com/eres.official01/' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/erespl18/' },
    { name: 'YouTube', href: 'https://www.youtube.com/@ERES_India' },
  ],
  founder: { name: 'Fazle Illahi', role: 'Founder and CEO' },
  states: ['Assam', 'Meghalaya', 'Arunachal Pradesh', 'Sikkim', 'Mizoram'],
};

export const nav = [
  { label: 'Our work', href: '/our-work/' },
  { label: 'Livelihood solutions', href: '/livelihood-solutions/' },
  { label: 'Impact', href: '/impact/' },
  { label: 'Stories', href: '/stories/' },
  { label: 'About', href: '/about/' },
  { label: 'Partner with us', href: '/partner-with-us/' },
];

export const waLink = (text = 'Hello ERES, I would like to know more.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
