/**
 * Master Product & Service Category Definitions (Categories 1–12).
 * Each category carries its own editorial angle, distribution scope,
 * layout variant, and SEO metadata.
 */

export const categories = [
  {
    id: 'drinking-water',
    number: '01',
    name: 'Drinking Water',
    fullName: 'Drinking Water Products',
    slug: 'drinking-water',
    route: '/products/drinking-water/',
    distributionScope: 'local-palani',
    distributionLabel: 'Palani & Surrounding Areas (~10 km)',
    layoutVariant: 'water-delivery',
    heroImage: '/images/water/water-hero-cans-bottles.jpg',
    shortDescription:
      '20L RO + UV water cans and packaged 1L, 500ml, and 300ml drinking water bottles supplied locally across Palani and nearby ~10 km areas.',
    introParagraph:
      'Convenient local drinking water supply tailored for homes, retail shops, offices, lodges, and function venues within Palani and surrounding ~10 km areas. Enquire for regular daily refills or event bottle quantities.',
    seoTitle: 'Drinking Water Suppliers in Palani | 20L RO + UV Cans & Bottles | SS Water Supply',
    seoDescription:
      'Local drinking water supply in Palani and ~10 km surrounding areas. Order 20L RO + UV water cans, 1L, 500ml, and 300ml water bottles for homes, businesses, and events.',
    highlights: [
      '20L RO + UV water cans suited for daily domestic and office dispensers',
      'Packaged 1 Litre, 500ml, and 300ml bottles for retail, travel, and functions',
      'Dedicated local Palani delivery coverage within approximately 10 km',
      'Straightforward repeat-order and daily supply enquiry workflow',
    ],
    applications: ['Households', 'Offices & Shops', 'Restaurants & Lodges', 'Local Functions & Gatherings'],
  },
  {
    id: 'areca-leaf',
    number: '02',
    name: 'Areca Leaf Products',
    fullName: 'Areca / Pakku Mattai Products',
    slug: 'areca-leaf',
    route: '/products/areca-leaf/',
    distributionScope: 'all-india',
    distributionLabel: 'All India Supply',
    layoutVariant: 'areca-craft',
    heroImage: '/images/areca/areca-plates-size-stack.jpg',
    shortDescription:
      'Natural pressed areca palm leaf (pakku mattai) round plates from 4 inch to 12 inch and areca bowls for catering, temples, and traditional meals.',
    introParagraph:
      'Pressed from naturally textured areca palm sheaths, our areca leaf range spans every serving size from 4-inch tasting plates up to full 12-inch meal plates and deep bowls for wholesale and bulk supply across India.',
    seoTitle: 'Areca Leaf Plates & Bowls Wholesale (Pakku Mattai) | All India Supply | SS Eco Products',
    seoDescription:
      'Bulk supplier of natural areca leaf (pakku mattai) plates in 4, 5, 6, 8, 10, 12 inch sizes and areca bowls across India for catering, events, and restaurants.',
    highlights: [
      'Six graduated plate diameters: 4", 5", 6", 8", 10", and 12" plus Areca Leaf Bowls',
      'Distinctive natural woody grain suitable for hot and cold Indian meals',
      'Rigid rim structure suited for buffet service, temple prasadam, and seated dining',
      'Bulk carton enquiries accepted from caterers and distributors across India',
    ],
    applications: ['Wedding Catering', 'Traditional Dining', 'Temple & Community Events', 'Restaurants & Food Stalls'],
  },
  {
    id: 'sugarcane-bagasse',
    number: '03',
    name: 'Sugarcane Bagasse Products',
    fullName: 'Sugarcane Bagasse Products',
    slug: 'sugarcane-bagasse',
    route: '/products/sugarcane-bagasse/',
    distributionScope: 'all-india',
    distributionLabel: 'All India Supply',
    layoutVariant: 'bagasse-matrix',
    heroImage: '/images/bagasse/bagasse-3cp-4cp-plates.jpg',
    shortDescription:
      'Moulded sugarcane bagasse round plates (9" to 12"), 3CP & 4CP compartment trays, 350ml bowls, and bagasse cups with or without lids.',
    introParagraph:
      'A complete moulded pulp tableware catalogue engineered for structured meal service, featuring flat plates, multi-compartment thali trays (3CP and 4CP), 350ml soup/curry bowls, and matching bagasse cups.',
    seoTitle: 'Sugarcane Bagasse Plates, 3CP/4CP Trays & Bowls Wholesale India | SS Eco Products',
    seoDescription:
      'Wholesale sugarcane bagasse plates (9–12 inch), 3CP & 4CP compartment plates, 350ml bowls, and sugarcane cups with lids supplied across India.',
    highlights: [
      'Standard round plates in 9", 10", 11", and 12" diameters',
      '3-compartment (9" & 10" 3CP) and 4-compartment (11" & 12" 4CP) meal trays',
      '350ml bowls plus Sugarcane Cups and Sugarcane Cups with Lids',
      'Clean off-white finish suited for corporate cafeterias, QSRs, and caterers',
    ],
    applications: ['Corporate Canteens', 'Cloud Kitchens', 'QSR & Takeaways', 'Event Thali Catering'],
  },
  {
    id: 'biodegradable',
    number: '04',
    name: 'Biodegradable Products',
    fullName: 'Biodegradable Products',
    slug: 'biodegradable',
    route: '/products/biodegradable/',
    distributionScope: 'all-india',
    distributionLabel: 'All India Supply',
    layoutVariant: 'editorial-catalog',
    heroImage: '/images/biodegradable/bio-pla-cara-plates.jpg',
    shortDescription:
      'PLA Bio Plates and Cara Bio Plates available across all standard food-service sizes for businesses requesting bio-series tableware.',
    introParagraph:
      'Dedicated bio-plate lines including PLA Bio Plates and Cara Bio Plates, offered across editable size configurations to match restaurant, catering, and institutional food-service requirements across India.',
    seoTitle: 'Biodegradable PLA & Cara Bio Plates Wholesale India | SS Eco Products',
    seoDescription:
      'Enquire for PLA Bio Plates and Cara Bio Plates across sizes for catering, hospitality, and food-service distribution across India.',
    highlights: [
      'PLA Bio Plates and Cara Bio Plates available in multiple editable sizes',
      'Smooth, clean surface finish suited for modern hospitality service',
      'Supplied against bulk and trade enquiries across India',
      'Exact size variants and packing quantities confirmed upon quotation',
    ],
    applications: ['Hospitality & Hotels', 'Corporate Events', 'Food Courts', 'Institutional Dining'],
  },
  {
    id: 'paper-plates-bowls',
    number: '05',
    name: 'Paper Plates & Bowls',
    fullName: 'Paper Plates & Bowls',
    slug: 'paper-plates-bowls',
    route: '/products/paper-plates-bowls/',
    distributionScope: 'all-india',
    distributionLabel: 'All India Supply',
    layoutVariant: 'editorial-catalog',
    heroImage: '/images/paper-products/paper-plates-bowls-mealbox.jpg',
    shortDescription:
      'Practical paper plates, paper bowls, and paper bowls paired with serving meal boxes for fast service, takeaway, and large functions.',
    introParagraph:
      'Lightweight, stackable paper tableware built for everyday food counters, snack stalls, takeaway combos, and high-turnover catering lines across India.',
    seoTitle: 'Paper Plates, Bowls & Paper Meal Boxes Wholesale Supplier India | SS Eco Products',
    seoDescription:
      'Bulk paper plates, paper bowls, and paper bowls with serving meal boxes supplied across India for caterers, sweet shops, and takeaway counters.',
    highlights: [
      'Everyday Paper Plates for snacks, tiffin, and light meals',
      'Paper Bowls for chaat, desserts, gravies, and side portions',
      'Paper Bowls with Serving Meal Boxes for structured takeaway combos',
      'Space-efficient stacking for high-volume kitchens and event pantries',
    ],
    applications: ['Snack & Chaat Counters', 'Takeaway Combos', 'Festival Counters', 'Office Pantries'],
  },
  {
    id: 'cups-glasses',
    number: '06',
    name: 'Cups & Glasses',
    fullName: 'Disposable Cups & Glasses',
    slug: 'cups-glasses',
    route: '/products/cups-glasses/',
    distributionScope: 'all-india',
    distributionLabel: 'All India Supply',
    layoutVariant: 'cups-showcase',
    heroImage: '/images/cups-glasses/paper-ripple-bamboo-cups.jpg',
    shortDescription:
      'Paper cups, ripple cups, bamboo paper cups, bio cups, normal/thick/parcel juice glasses, 2-in-1 juice parcel counters, dome lids, and straws.',
    introParagraph:
      'A specialized beverage-service range covering hot tea and coffee cups, corrugated ripple cups, clear juice glasses, parcel-ready juice counters, dome lids, and straws for cafés, juice bars, and caterers.',
    seoTitle: 'Paper Cups, Ripple Cups, Juice Glasses & Dome Lids Wholesale | SS Eco Products',
    seoDescription:
      'Complete beverage disposables catalogue: paper cups, ripple cups, bamboo paper cups, bio cups, juice glasses, 2-in-1 parcel counters, dome lids, and straws.',
    highlights: [
      'Hot & cold cup options: Paper, Ripple, Bamboo Paper, and Bio Cups',
      'Juice glass range: Normal, Thick, Parcel Special, and 2-in-1 Parcel Counter',
      'Matching Dome Lids and Straws for takeaway beverage service',
      'Consistent trade supply across India for cafés, bakeries, and juice shops',
    ],
    applications: ['Cafés & Tea Stalls', 'Fresh Juice Parlours', 'Beverage Takeaways', 'Event Beverage Counters'],
  },
  {
    id: 'food-packaging',
    number: '07',
    name: 'Food Packing Containers',
    fullName: 'Food Packing Containers',
    slug: 'food-packaging',
    route: '/products/food-packaging/',
    distributionScope: 'all-india',
    distributionLabel: 'All India Supply',
    layoutVariant: 'packaging-grid',
    heroImage: '/images/food-packaging/meal-boxes-chutney-containers.jpg',
    shortDescription:
      'Food packing plates, containers, 25ml & 50ml chutney cups, 650ml meal boxes, snacks boxes, 7x7/8x8/9x9 pizza boxes, burger & sandwich boxes.',
    introParagraph:
      'Purpose-built food parcel and takeaway packaging spanning chutney portion cups, 650ml meal boxes, big & small snack boxes, three pizza box dimensions (7×7, 8×8, 9×9 inch), burger boxes, and sandwich boxes.',
    seoTitle: 'Food Packing Containers, 650ml Meal Boxes & Pizza Boxes Wholesale India | SS Eco Products',
    seoDescription:
      'Wholesale food packing plates, 25ml & 50ml chutney containers, 650ml meal boxes, snack boxes, 7x7/8x8/9x9 pizza boxes, burger and sandwich boxes across India.',
    highlights: [
      'Portion & meal formats: 25ml/50ml chutney cups, 650ml meal boxes, food packing plates',
      'Dedicated fast-food cartons: 7×7, 8×8, and 9×9 inch pizza boxes',
      'Snacks boxes (Big & Small), Burger Boxes, and Sandwich Boxes',
      'Suited for restaurants, cloud kitchens, pizzerias, and parcel counters across India',
    ],
    applications: ['Restaurants & Hotels', 'Pizzerias & Fast Food', 'Cloud Kitchens', 'Sweet & Snack Shops'],
  },
  {
    id: 'bakery-packaging',
    number: '08',
    name: 'Bakery Products',
    fullName: 'Bakery Products',
    slug: 'bakery-packaging',
    route: '/products/bakery-packaging/',
    distributionScope: 'all-india',
    distributionLabel: 'All India Supply',
    layoutVariant: 'bakery-showcase',
    heroImage: '/images/bakery/cake-cupcake-bakery-boxes.jpg',
    shortDescription:
      'Presentation-focused cake boxes, cupcake boxes, and bakery boxes designed to protect delicate pastries and celebration cakes in transit.',
    introParagraph:
      'Clean, structured paperboard packaging crafted for bakeries, patisseries, home bakers, and dessert counters | protecting frosted cakes, cupcakes, and assorted bakes from counter to celebration table.',
    seoTitle: 'Cake Boxes, Cupcake Boxes & Bakery Packaging Wholesale India | SS Eco Products',
    seoDescription:
      'Wholesale cake boxes, cupcake boxes, and bakery boxes for bakeries, patisseries, and dessert businesses across India.',
    highlights: [
      'Dedicated Cake Boxes, Cupcake Boxes, and assorted Bakery Boxes',
      'Clean exterior finish that elevates counter presentation',
      'Protective folding structure suited for local takeaway and celebration orders',
      'Bulk supply enquiries welcomed from bakeries across India',
    ],
    applications: ['Retail Bakeries', 'Patisseries & Cake Shops', 'Home Bakers', 'Dessert & Pastry Catering'],
  },
  {
    id: 'cutlery-serving',
    number: '09',
    name: 'Cutlery & Serving',
    fullName: 'Cutlery & Serving Products',
    slug: 'cutlery-serving',
    route: '/products/cutlery-serving/',
    distributionScope: 'all-india',
    distributionLabel: 'All India Supply',
    layoutVariant: 'cutlery-craft',
    heroImage: '/images/cutlery/wooden-spoons-forks-bamboo.jpg',
    shortDescription:
      'Smooth-finish wooden spoons, wooden forks, bamboo cutlery, and an editable group of food serving products for catering and takeaways.',
    introParagraph:
      'Natural-finish wooden and bamboo cutlery paired with practical food serving accessories, complementing areca, bagasse, and paper tableware orders across India.',
    seoTitle: 'Wooden Spoons, Forks & Bamboo Cutlery Wholesale India | SS Eco Products',
    seoDescription:
      'Wholesale wooden spoons, wooden forks, bamboo cutlery, and food serving products supplied across India for catering and food-service businesses.',
    highlights: [
      'Wooden Spoons and Wooden Forks with smooth, splinter-conscious finishing',
      'Bamboo Cutlery options for elevated dining and eco-conscious events',
      'Editable Food Serving Products group tailored to catering setups',
      'Easy to bundle with plates, bowls, and takeaway meal boxes',
    ],
    applications: ['Takeaway Meal Kits', 'Event Buffets', 'Ice Cream & Dessert Counters', 'Cafés & Food Trucks'],
  },
  {
    id: 'household-disposables',
    number: '10',
    name: 'Household & Packing Products',
    fullName: 'Packing & Household Disposables',
    slug: 'household-disposables',
    route: '/products/household-disposables/',
    distributionScope: 'all-india',
    distributionLabel: 'All India Supply',
    layoutVariant: 'editorial-catalog',
    heroImage: '/images/household/tissue-kitchen-rolls-gloves.jpg',
    shortDescription:
      'Food packing covers, packing covers, table rolls, tissue papers, kitchen rolls, garbage bags, bio carry bags, gloves, and chef caps.',
    introParagraph:
      'Essential back-of-house hygiene, dining-table prep, and retail packing consumables | supplying kitchens, catering teams, supermarkets, and households across India.',
    seoTitle: 'Packing Covers, Table Rolls, Tissues, Bio Carry Bags & Hygiene Disposables | SS Eco Products',
    seoDescription:
      'Bulk supplier of food packing covers, table rolls, tissue papers, kitchen rolls, garbage bags, bio carry bags, gloves, and chef caps across India.',
    highlights: [
      'Food Packing Covers, general Packing Covers, and Bio Carry Bags',
      'Dining & kitchen paper goods: Table Rolls, Tissue Papers, Kitchen Rolls',
      'Kitchen hygiene & waste essentials: Gloves, Chef Caps, Garbage Bags',
      'Consolidated bulk supply for hotels, caterers, retailers, and institutions',
    ],
    applications: ['Commercial Kitchens', 'Catering Prep & Hygiene', 'Retail & Grocery Counters', 'Households'],
  },
];

export const cateringRequirementsCategory = {
  id: 'catering-event-requirements',
  number: '11',
  name: 'Catering & Event Requirements',
  slug: 'catering-event-requirements',
  route: '/catering-event-requirements/',
  heroImage: '/images/events/catering-setup-buffet.jpg',
  seoTitle: 'Catering & Event Function Requirements | Disposables & Event Supply | SS Water Supply & Eco Products',
  seoDescription:
    'Integrated catering disposable products, food serving requirements, marriage function kits, decoration, and DJ/party arrangements.',
  requirements: [
    {
      id: 'catering-disposable-products',
      title: 'Catering Disposable Products',
      summary:
        'Consolidated bulk packs of areca plates, bagasse trays, paper bowls, water bottles, juice glasses, tissues, and wooden cutlery calibrated to your guest headcount.',
      image: '/images/areca/areca-meal-serving-scene.jpg',
      linkedCategories: ['areca-leaf', 'sugarcane-bagasse', 'cups-glasses', 'cutlery-serving'],
    },
    {
      id: 'food-serving-requirements',
      title: 'Food Serving Requirements',
      summary:
        'Table rolls, serving bowls, chutney cups, parcel covers, kitchen hygiene gloves, chef caps, and waste management bags for smooth buffet and dining-hall turnover.',
      image: '/images/household/tissue-kitchen-rolls-gloves.jpg',
      linkedCategories: ['paper-plates-bowls', 'household-disposables', 'food-packaging'],
    },
    {
      id: 'marriage-function-requirements',
      title: 'Marriage Function Requirements',
      summary:
        'End-to-end dining disposables, 300ml/500ml water bottles for hall seating, 20L water cans (within Palani ~10 km), and coordinated function supplies.',
      image: '/images/events/wedding-dining-arrangement.jpg',
      linkedCategories: ['drinking-water', 'areca-leaf', 'paper-plates-bowls'],
    },
    {
      id: 'event-management-services',
      title: 'Event Management Services',
      summary:
        'Structured planning support covering weddings, receptions, birthdays, housewarmings, corporate gatherings, and catering coordination.',
      image: '/images/events/reception-stage-decor.jpg',
      linkedRoute: '/event-management/',
    },
    {
      id: 'decoration-requirements',
      title: 'Decoration Requirements',
      summary:
        'Custom floral, entrance, stage, and themed table styling arranged to suit family functions, receptions, and celebratory milestones.',
      image: '/images/events/birthday-party-decor.jpg',
      linkedRoute: '/event-management/decorations/',
    },
    {
      id: 'dj-party-requirements',
      title: 'DJ & Party Requirements',
      summary:
        'Audio, lighting, DJ console, and entertainment coordination tailored for sangeets, receptions, birthday parties, and corporate evenings.',
      image: '/images/events/dj-party-lighting-setup.jpg',
      linkedRoute: '/event-management/dj-parties/',
    },
  ],
};

export function getCategoryBySlug(slug) {
  return categories.find((c) => c.slug === slug);
}
