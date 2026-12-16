import { waterServiceAreas } from '../data/waterServiceAreas';

export const primaryNavigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about/' },
  {
    label: 'Products',
    to: '/products/',
    hasDropdown: true,
    dropdownType: 'products',
  },
  { label: 'Event Management', to: '/event-management/' },
  {
    label: 'Service Areas',
    to: '/service-areas/',
    hasDropdown: true,
    dropdownType: 'areas',
  },
  { label: 'Gallery', to: '/gallery/' },
  { label: 'Contact', to: '/contact/' },
];

export const productDropdownGroups = {
  localWater: {
    heading: 'Local Water Supply (Palani ~10 km)',
    items: [
      { label: 'Drinking Water Overview', to: '/products/drinking-water/' },
      { label: '20L RO + UV Water Cans', to: '/products/drinking-water/20l-ro-uv-water-cans/' },
      { label: '1 Litre Water Bottles', to: '/products/drinking-water/1-litre-water-bottles/' },
      { label: '500ml Water Bottles', to: '/products/drinking-water/500ml-water-bottles/' },
      { label: '300ml Water Bottles', to: '/products/drinking-water/300ml-water-bottles/' },
    ],
  },
  ecoCategories: [
    { label: 'Areca Leaf Products', to: '/products/areca-leaf/' },
    { label: 'Sugarcane Bagasse Products', to: '/products/sugarcane-bagasse/' },
    { label: 'Biodegradable Products', to: '/products/biodegradable/' },
    { label: 'Paper Plates & Bowls', to: '/products/paper-plates-bowls/' },
    { label: 'Cups & Glasses', to: '/products/cups-glasses/' },
    { label: 'Food Packing Containers', to: '/products/food-packaging/' },
    { label: 'Bakery Products', to: '/products/bakery-packaging/' },
    { label: 'Cutlery & Serving', to: '/products/cutlery-serving/' },
    { label: 'Household & Packing Products', to: '/products/household-disposables/' },
    { label: 'Catering & Event Requirements', to: '/catering-event-requirements/' },
  ],
};

export const serviceAreaDropdownGroups = {
  featured: [
    { label: 'All Service Areas Directory', to: '/service-areas/' },
    { label: 'Eco-Products All India Supply', to: '/eco-products-all-india/' },
    { label: 'Event Coverage & Enquiries', to: '/event-management/' },
  ],
  palaniWaterAreas: waterServiceAreas.map((area) => ({
    label: area.shortName,
    to: area.route,
  })),
};
