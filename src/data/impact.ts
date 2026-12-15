// Sources: ERES records; Climate Collective Foundation climate impact certificates
// (Oct 2018 – Mar 2026); Upaya Social Ventures and Social Lens impact assessment (2026).

export const headline = [
  { value: '4.52 MW', label: 'of solar capacity installed', source: 'ERES' },
  { value: '1,000+', label: 'health facilities solarised', source: 'ERES' },
  { value: '242', label: 'educational institutions electrified', source: 'ERES' },
  { value: '486', label: 'livelihood solutions supported', source: 'ERES' },
  { value: '500', label: 'home solar systems installed', source: 'ERES' },
  { value: '14,932 t', label: 'CO₂e emissions avoided', source: 'CCF consolidated certificate' },
];

export const extra = [
  { value: '2.5 million+', label: 'people reached', source: 'ERES' },
  { value: '419,495', label: 'hours of manual labour saved by solar livelihood machines', source: 'CCF livelihood certificate' },
];

// tCO2e avoided by area of work, Oct 2018 – Mar 2026 (Climate Collective Foundation)
export const ccfByVertical: Record<string, number> = {
  health: 12477.37,
  livelihoods: 1439.87,
  education: 641.02,
  lighting: 366.93,
  'disaster-resilience': 7.42,
};
export const ccfTotal = 14932.61;

export const usv = {
  sample: '130 rural entrepreneurs surveyed in Assam and Meghalaya',
  points: [
    { value: '94%', label: 'would recommend ERES to friends and family' },
    { value: '85%', label: 'say their enterprise helps them work towards their goals' },
    { value: '~9×', label: 'rise in daily income reported by solar blacksmiths' },
    { value: '~2×', label: 'daily income for rice processing units (about +109%)' },
    { value: '83%', label: 'of those with loans repay them from ERES-linked income' },
    { value: '44%', label: 'of entrepreneurs surveyed are women' },
  ],
  source: 'Upaya Social Ventures and Social Lens, ClimaFii Alliance impact assessment, 2026',
};
