export type Product = { name: string; what: string; for: string; range?: string; photo?: string };
export type Category = { slug: string; name: string; products: Product[] };

export const categories: Category[] = [
  {
    slug: 'agriculture',
    name: 'Agriculture and irrigation',
    products: [
      { name: 'Solar water pump', what: 'Pumps water for irrigation, drinking water, fish ponds and livestock, with no fuel cost.', for: 'Farmers, fish farmers, villages', range: '0.3 HP to 5 HP and above', photo: 'livelihood-11' },
      { name: 'Solar aerator', what: 'Adds oxygen to pond water so fish and shrimp grow better.', for: 'Fish farms, shrimp culture, aquaculture ponds', range: '1 HP to 3 HP' },
    ],
  },
  {
    slug: 'food',
    name: 'Food processing',
    products: [
      { name: 'Solar rice huller', what: 'Village-level rice milling at lower processing cost, even off-grid.', for: 'Rice mills, FPOs, SHGs, rural entrepreneurs', range: '3 HP', photo: 'livelihood-03' },
      { name: 'Solar bakery unit', what: 'Dependable, energy-efficient power for baking and food processing.', for: 'Rural bakeries, small food businesses' },
      { name: 'Solar turmeric and spice processing unit', what: 'Processes turmeric and other spices so farmers can sell a higher-value product.', for: 'Farmers, FPOs, spice producers', photo: 'livelihood-16' },
      { name: 'Solar dryer', what: 'Hygienic drying for fruit, vegetables, spices, fish and herbs.', for: 'Farmers, food processors', range: '20 kg to 500 kg' },
      { name: 'Solar dairy processing unit', what: 'Milk chilling and dairy processing on solar power.', for: 'Dairy cooperatives, milk collection centres', photo: 'livelihood-04' },
      { name: 'Solar DC freezer', what: 'Efficient cold storage for dairy, fish, meat and vaccines, with battery back-up options.', for: 'Shops, dairies, health and community use', range: '100 to 250 litres' },
      { name: 'Solar cold storage', what: 'Keeps fruit, vegetables, dairy, fish and meat fresh for longer and cuts post-harvest losses.', for: 'FPOs, cooperatives, traders', range: '5 to 25 MT' },
    ],
  },
  {
    slug: 'textiles-crafts',
    name: 'Textiles and crafts',
    products: [
      { name: 'Solar silk reeling and spinning machine', what: 'Reels and spins silk yarn with less dependence on grid power.', for: 'Sericulture clusters, weaving communities', photo: 'livelihood-15' },
      { name: 'Solar sewing machine', what: 'Runs all day at low cost for tailoring and garment work.', for: 'Tailoring units, SHGs, livelihood projects', photo: 'livelihood-10' },
      { name: 'Solar pottery unit', what: 'A powered pottery wheel that raises output and quality.', for: 'Potters and craft artisans', photo: 'livelihood-07' },
    ],
  },
  {
    slug: 'manufacturing',
    name: 'Rural manufacturing',
    products: [
      { name: 'Solar blacksmith blower', what: 'A solar-powered blower for the forge.', for: 'Village blacksmiths, fabrication workshops', photo: 'livelihood-12' },
      { name: 'Solar power hammer', what: 'Heavy-duty forging that cuts manual effort and raises output.', for: 'Blacksmith workshops, micro-industries', photo: 'livelihood-13' },
    ],
  },
  {
    slug: 'community',
    name: 'Community and enterprise',
    products: [
      { name: 'Solar digital service centre', what: 'Uninterrupted power for digital and e-governance services.', for: 'Common Service Centres, Lok Seva Kendras, community facilities', photo: 'livelihood-02' },
      { name: 'Solar livelihood centre', what: 'One shared solar system that runs several machines, used by many enterprises.', for: 'SHGs, FPOs, cooperatives, rural entrepreneurs', photo: 'livelihood-08' },
      { name: 'Solar street lights', what: 'Dusk-to-dawn lighting with low maintenance and a long life.', for: 'Roads, schools, health centres, farms, fish ponds', photo: 'lighting-01' },
    ],
  },
];
