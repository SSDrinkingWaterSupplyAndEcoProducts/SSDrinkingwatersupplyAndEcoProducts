/**
 * Dedicated Water Delivery Service Areas around Palani (~10 km radius)
 * Dispatched from: Palani Rd, New, Ayakudi East, Tamil Nadu 624613
 *
 * Every location maps to its own canonical `/water-delivery-<slug>/` page with
 * landmark context, full FloodMasters multi-band structure, and drinking water SKUs.
 */

const SHARED_CORRIDOR_GALLERY = [
  {
    src: '/images/areas/water-cans-depot-row.jpg',
    caption: '20L RO + UV returnable water cans stocked for scheduled local dispatch',
  },
  {
    src: '/images/water/water-hero-cans-bottles.jpg',
    caption: 'Complete drinking water format lineup: 20L cans with 1L, 500ml & 300ml bottles',
  },
  {
    src: '/images/water/500ml-300ml-water-bottles.jpg',
    caption: 'Sealed 500ml and 300ml bottles tailored for halls, shops, and meetings',
  },
  {
    src: '/images/areas/eco-tableware-flatlay.jpg',
    caption: 'Optional event pairing with All-India areca, bagasse, and eco catering disposables',
  },
];

const AREA_DEFINITIONS = [
  {
    slug: 'palani',
    name: 'Palani Town',
    shortName: 'Palani',
    famousLandmark: 'Arulmigu Dhandayuthapani Swamy Hill Temple, Bus Stand & Gandhi Market',
    corridorTag: 'Central Town Commercial & Temple Corridor',
    heroImage: '/images/areas/palani-hills-hero.jpg',
    heroAlt: 'Palani Murugan Hill Temple skyline surrounded by foothills and coconut palms',
    heroWhite: 'Drinking Water Delivery in',
    heroAccent: 'Palani Town & Bazaar Belt.',
    heroSummary:
      'Dependable 20L RO + UV dispenser cans and sealed 1L, 500ml, and 300ml drinking water bottles supplied from our nearby Palani Rd, New, Ayakudi East hub across Palani town.',
    localContext:
      'Palani anchors commercial activity, pilgrim hospitality, medical clinics, tuition centers, and family neighborhoods beneath the famous Sivagiri Hill Temple. High daily footfall around Gandhi Market, RMTC Depot, Old Dharapuram Road, and Dindigul Road makes predictable 20L water can replenishment and sealed retail bottles essential year-round.',
    terrainNote:
      'Dispatches travel directly west along the main Palani Rd corridor from Ayakudi East (624613), keeping both morning commercial drops and recurring residential refill enquiries straightforward.',
    keyBuyers: [
      'Retail shops, textile showrooms & bazaar counters along Gandhi Market & Town Bus Stand',
      'Private clinics, diagnostic labs, pharmacies & educational institutes',
      'Kalyana mandapams, lodge reception desks & pilgrim dining halls',
      'Apartment flats, independent homes & home-office setups',
    ],
    nearbySlugs: ['adivaram', 'anna-nagar', 'lakshmipuram', 'housing-board', 'new-ayakudi', 'sivagiripatti'],
  },
  {
    slug: 'adivaram',
    name: 'Adivaram',
    shortName: 'Adivaram',
    famousLandmark: 'Girivalam Path, Winch Station & Rope Car Lower Foothills',
    corridorTag: 'Temple Foothills & Pilgrim Choultries',
    heroImage: '/images/areas/adivaram-girivalam-foothills.jpg',
    heroAlt: 'Stone-paved Girivalam walkway at Adivaram foothills below Palani Hill Temple',
    heroWhite: 'Clean Drinking Water at',
    heroAccent: 'Adivaram & Girivalam Foothills.',
    heroSummary:
      'Structured hydration supply for Adivaram choultries, lodges, prasadam counters, foot-of-the-hill shops, and resident homes surrounding the sacred Girivalam loop.',
    localContext:
      'At the foot of the rocky Palani hill, Adivaram experiences continuous devotional movement around the Winch and Rope Car lower terminals, Sannathi Street, and the tree-lined Girivalam pathway. Choultries, guest cottages, anna-dhanam halls, and roadside refreshment stalls require crisp sealed 300ml and 500ml bottles alongside steady 20L dispenser cans.',
    terrainNote:
      'During festival seasons, Pournami Girivalam nights, and auspicious marriage dates, advance water booking helps venue hosts pair drinking water with areca leaf plates and eco cups.',
    keyBuyers: [
      'Mutt cottages, choultries & guest lodges around the Winch & Rope Car approaches',
      'Annadhanam dining halls & pooja article shops near Sannathi Street',
      'Pilgrim rest houses and resident family homes along Girivalam Veethi',
      'Caterers needing sealed 300ml / 500ml bottles alongside eco plates',
    ],
    nearbySlugs: ['palani', 'sivagiripatti', 'anna-nagar', 'housing-board', 'lakshmipuram'],
  },
  {
    slug: 'old-ayakudi',
    name: 'Old Ayakudi (Pazhaya Ayakudi)',
    shortName: 'Old Ayakudi',
    famousLandmark: 'Historic Ayakudi Guava Orchards, Village Temple & Agraharam',
    corridorTag: 'Immediate Home Base · Guava Belt Households',
    heroImage: '/images/areas/ayakudi-guava-orchards.jpg',
    heroAlt: 'Lush green Ayakudi guava and banana orchards with Western Ghats hills in the distance',
    heroWhite: 'Reliable Water Supply in',
    heroAccent: 'Old Ayakudi & Orchard Homes.',
    heroSummary:
      'Direct neighborhood delivery of 20L RO + UV water cans and event water bottles for families, orchard farmhouses, and community gatherings throughout Old Ayakudi.',
    localContext:
      'Renowned across Tamil Nadu for Ayakudi guavas and fertile horticultural groves, Old Ayakudi blends serene residential lanes, traditional temples, and active produce trading yards right beside our Ayakudi East facility (PIN 624613).',
    terrainNote:
      'Because our dispatch base sits right in the Ayakudi East corridor, Old Ayakudi households and local family functions benefit from minimal transit distance and responsive refill scheduling.',
    keyBuyers: [
      'Multi-generational independent houses & family courtyards in Pazhaya Ayakudi',
      'Guava orchard sorting sheds & agricultural trader offices',
      'Local temple festivals, family poojas & ear-piercing ceremonies',
      'Small grocery stores stocking 1L and 500ml water bottles',
    ],
    nearbySlugs: ['new-ayakudi', 'thattankulam', 'thamaraikulam', 'kalikkanaickenpatti', 'palani'],
  },
  {
    slug: 'new-ayakudi',
    name: 'New Ayakudi (Ayakudi East)',
    shortName: 'New Ayakudi',
    famousLandmark: 'Palani Rd Corridor (PIN 624613), Main Hub & Highway Strip',
    corridorTag: 'Primary Dispatch Hub · PIN 624613',
    heroImage: '/images/areas/new-ayakudi-palani-rd.jpg',
    heroAlt: 'Palani Rd highway corridor at New Ayakudi East with shops and foothill views',
    heroWhite: 'Dispatched Direct From',
    heroAccent: 'New Ayakudi & Palani Rd 624613.',
    heroSummary:
      'SS Water Supply & Eco Products operates directly at Palani Rd, New, Ayakudi East, Tamil Nadu 624613, serving immediate residential layouts, shops, and businesses.',
    localContext:
      'New Ayakudi along the Palani Road stretch serves as a growing residential and light-commercial gateway linking Dindigul highway commuters with Palani town. Our base of operations resides right here, coordinating local 20L can runs and sample checks for eco packaging.',
    terrainNote:
      'Businesses, tea stalls, bakeries, workshops, and family residences across New Ayakudi can also coordinate pan-India eco packaging cartons directly alongside their local water enquiries.',
    keyBuyers: [
      'Immediate homes, rental quarters & gated streets in New Ayakudi East',
      'Highway bakeries, tea stalls, hardware shops & service workshops on Palani Rd',
      'Local schools, clinics & cooperative offices around PIN 624613',
      'Local event hosts booking integrated water + eco dining kits',
    ],
    nearbySlugs: ['old-ayakudi', 'palani', 'thattankulam', 'erramanaickenpatti', 'pethanaickenpatti'],
  },
  {
    slug: 'sivagiripatti',
    name: 'Sivagiripatti',
    shortName: 'Sivagiripatti',
    famousLandmark: 'Idumban Hill Backdrop, Shanmuganadhi Watercourse & Reservoir Views',
    corridorTag: 'Foothill Residential & Hill-View Pocket',
    heroImage: '/images/areas/sivagiripatti-idumban-hill.jpg',
    heroAlt: 'Sivagiripatti lake reflecting Idumban Hill framed by palm trees at golden hour',
    heroWhite: 'Pure Water Delivery Across',
    heroAccent: 'Sivagiripatti & Idumban Foothills.',
    heroSummary:
      'Consistent 20L dispenser water cans and sealed bottles delivered cleanly to Sivagiripatti homes, hill-view layouts, schools, and neighborhood gatherings.',
    localContext:
      'Bordered by scenic views of Idumban Hill and the Palani lakefront stretch, Sivagiripatti blends older village streets with newly expanded family residences, schools, and semi-urban establishments just south-west of central Palani.',
    terrainNote:
      'Groundwater hardness around rocky foothills makes clean 20L RO + UV drinking water cans the preferred daily standard for cooking, tea preparation, and children’s hydration in Sivagiripatti.',
    keyBuyers: [
      'Family residences near Idumban Hill approach roads & Sivagiripatti streets',
      'Local educational campuses, tuition hostels & staff rooms',
      'Community function venues & neighbourhood housewarmings',
      'Corner provision stores stocking 1L & 500ml water cases',
    ],
    nearbySlugs: ['adivaram', 'palani', 'balasamudram', 'kavalapatti', 'anna-nagar'],
  },
  {
    slug: 'balasamudram',
    name: 'Balasamudram',
    shortName: 'Balasamudram',
    famousLandmark: 'Palar Porundalar Dam Canal, Mango Groves & Town Panchayat Belt',
    corridorTag: 'Southern Town Panchayat & Mango Orchards',
    heroImage: '/images/areas/kodaimangalam-coconut-hills.jpg',
    heroAlt: 'Coconut and mango groves near Western Ghats foothills around Balasamudram',
    heroWhite: 'Dependable Water Cans in',
    heroAccent: 'Balasamudram & Dam Canal Belt.',
    heroSummary:
      'Regular 20L RO + UV water cans and sealed function bottle cases supplied across Balasamudram Town Panchayat wards, farms, and family homes within ~10 km of Palani.',
    localContext:
      'Seated south of Palani on the scenic road toward Palar Porundalar Dam and Kodaikanal foothills, Balasamudram encompasses lively residential streets, panchayat institutions, fertile mango and coconut estates, and traditional celebration halls.',
    terrainNote:
      'Both daily home dispenser users and seasonal harvest/function gatherings in Balasamudram rely on punctual 20L can exchange plus sealed 500ml/300ml guest bottles.',
    keyBuyers: [
      'Households throughout Balasamudram main wards & foothills extensions',
      'Panchayat offices, rural banks, clinics & local commercial outlets',
      'Mango and coconut farm estates requiring crew drinking water cans',
      'Marriage halls & temple festival committees across Balasamudram',
    ],
    nearbySlugs: ['sivagiripatti', 'palani', 'kavalapatti', 'adivaram', 'lakshmipuram'],
  },
  {
    slug: 'thattankulam',
    name: 'Thattankulam',
    shortName: 'Thattankulam',
    famousLandmark: 'Thattankulam Village Tank Bund & Ayakudi Border Fields',
    corridorTag: 'Lake-Side Village & Residential Extensions',
    heroImage: '/images/areas/thamaraikulam-lotus-pond.jpg',
    heroAlt: 'Village irrigation pond and stone embankment in Thattankulam corridor',
    heroWhite: 'Scheduled Water Delivery for',
    heroAccent: 'Thattankulam Homes & Farms.',
    heroSummary:
      'Clean 20L RO + UV drinking water cans and sealed bottles supplied directly from neighboring Ayakudi East to Thattankulam residences and rural establishments.',
    localContext:
      'Named after its traditional irrigation tank, Thattankulam sits neatly between the Ayakudi belt and outer agricultural tracts. Residents balance agricultural routines with commuting into Palani town, creating steady demand for reliable domestic water cans.',
    terrainNote:
      'Short road distance from Palani Rd, Ayakudi East ensures smooth access even for bulk 20L can orders during summer peak heat and family ceremonies.',
    keyBuyers: [
      'Village households and newly built family homes near Thattankulam Tank',
      'Agricultural pump-house residences & smallholder dairy setups',
      'Small general stores & local tea stalls needing 1L/500ml cases',
      'Ear-piercing, betrothal & housewarming family hosts',
    ],
    nearbySlugs: ['old-ayakudi', 'new-ayakudi', 'thamaraikulam', 'mollampatti', 'pethanaickenpatti'],
  },
  {
    slug: 'anna-nagar',
    name: 'Anna Nagar (Palani)',
    shortName: 'Anna Nagar',
    famousLandmark: 'Planned Town Residential Avenues, Schools & Family Clinics',
    corridorTag: 'Urban Residential Ward · Palani',
    heroImage: '/images/areas/anna-nagar-residential.jpg',
    heroAlt: 'Tree-lined clean residential avenue with South Indian family homes in Anna Nagar, Palani',
    heroWhite: 'Doorstep Water Supply in',
    heroAccent: 'Anna Nagar, Palani.',
    heroSummary:
      'Clean 20L RO + UV water cans and sealed event bottle cases delivered to Anna Nagar residences, apartments, offices, and healthcare practices in Palani.',
    localContext:
      'Known for organized residential streets, educational institutions, medical consulting suites, and quiet family apartments, Anna Nagar has high expectations for hygienic, taste-consistent 20L dispenser cans.',
    terrainNote:
      'We support predictable weekly home cycles as well as compact 300ml/500ml bottle packs for family birthdays, pujas, and clinic waiting rooms.',
    keyBuyers: [
      'Apartments, duplex homes & senior-citizen households in Anna Nagar',
      'Dental clinics, physiotherapy centres, pharmacies & tuition classes',
      'Small business offices requiring clean 20L dispenser stations',
      'Birthday & intimate family dinner hosts pairing water + eco plates',
    ],
    nearbySlugs: ['palani', 'housing-board', 'lakshmipuram', 'adivaram', 'sivagiripatti'],
  },
  {
    slug: 'lakshmipuram',
    name: 'Lakshmipuram',
    shortName: 'Lakshmipuram',
    famousLandmark: 'Lakshmipuram Commercial Streets, Mandapams & Trading Shops',
    corridorTag: 'Busy Commercial & Mandapam Hub',
    heroImage: '/images/areas/lakshmipuram-bazaar-street.jpg',
    heroAlt: 'South Indian market and mandapam street in Lakshmipuram near Palani',
    heroWhite: 'Bulk & Shop Water Supply in',
    heroAccent: 'Lakshmipuram, Palani.',
    heroSummary:
      'Commercial 20L water cans and sealed 1L, 500ml, and 300ml bottle packs for Lakshmipuram retail stores, mandapams, bakeries, restaurants, and family lanes.',
    localContext:
      'Lakshmipuram stands out for active trade counters, sweet stalls, marriage mandapams, jewelry shops, and dense residential cross-streets inside Palani municipal limits. Shop staff depend on fresh 20L dispensers while takeaway food stalls pair bottled water with eco food boxes.',
    terrainNote:
      'Commercial accounts in Lakshmipuram frequently bundle daily water supply with SS Water Supply & Eco Products’ meal containers, tissues, and carry bags.',
    keyBuyers: [
      'Retail shops, jewelers, textile dealers & commercial offices',
      'Restaurants, bakeries & snack counters needing both water & packing boxes',
      'Kalyana mandapams scheduling wedding & reception bottle pallets',
      'Residential cross-streets adjoining Lakshmipuram main road',
    ],
    nearbySlugs: ['palani', 'anna-nagar', 'housing-board', 'adivaram', 'balasamudram'],
  },
  {
    slug: 'housing-board',
    name: 'Housing Board (TNHB)',
    shortName: 'Housing Board',
    famousLandmark: 'TNHB Colony Residential Blocks, Evening Parks & Shops',
    corridorTag: 'Organized Housing Colony · Palani',
    heroImage: '/images/areas/anna-nagar-residential.jpg',
    heroAlt: 'Clean organized South Indian housing colony streets around Housing Board Palani',
    heroWhite: 'Daily Hydration Service for',
    heroAccent: 'Housing Board (TNHB), Palani.',
    heroSummary:
      'Hygienic 20L RO + UV water cans and sealed 1L, 500ml, and 300ml drinking water bottles delivered straight to TNHB Housing Board flats, homes, and local shops.',
    localContext:
      'Palani’s TNHB Housing Board phases house hundreds of working families, retired pensioners, government employees, and active neighborhood provision shops. Reliable doorstep exchange of sealed 20L dispenser cans removes heavy lifting from daily routines.',
    terrainNote:
      'Wide colony internal roads make Housing Board routes smooth for scheduled recurring drops and family celebration bulk orders alike.',
    keyBuyers: [
      'TNHB multi-story residential blocks & independent colony houses',
      'Colony grocery marts, parlors, gyms & tailoring boutiques',
      'Residents organizing griha-pravesh, retirement & birthday gatherings',
      'Working families on steady weekly 20L RO + UV exchange cycles',
    ],
    nearbySlugs: ['anna-nagar', 'palani', 'lakshmipuram', 'adivaram', 'sivagiripatti'],
  },
  {
    slug: 'kodaimangalam',
    name: 'Kodaimangalam',
    shortName: 'Kodaimangalam',
    famousLandmark: 'Western Ghats Foothill Coconut Plantations & Mist Hills',
    corridorTag: 'Western Foothills Coconut Belt (~10 km)',
    heroImage: '/images/areas/kodaimangalam-coconut-hills.jpg',
    heroAlt: 'Tall coconut palm plantations beneath misty Western Ghats ridges in Kodaimangalam',
    heroWhite: 'Pure Water Supply Across',
    heroAccent: 'Kodaimangalam & Coconut Belt.',
    heroSummary:
      'Clean 20L RO + UV water cans and sealed bottle cartons delivered to homes, farm bungalows, coconut trading yards, and temples in Kodaimangalam.',
    localContext:
      'Framed by tall coconut topes and sweeping views of the lower Palani hill range, Kodaimangalam is a tranquil agrarian belt south-east/south-west of Palani town where farmstead residences and grove workers benefit from mineralized RO + UV drinking water.',
    terrainNote:
      'Agricultural families and coconut processing units often pair 20L water cans with bulk areca leaf plates for village feasts and temple Pongal gatherings.',
    keyBuyers: [
      'Farmhouses & coconut plantation family estates in Kodaimangalam',
      'Village provision shops stocking 1L and 500ml water packs',
      'Local temple festivals & harvest celebration committees',
      'Rural school & community hall water dispensers',
    ],
    nearbySlugs: ['neikarapatti', 'kavalapatti', 'balasamudram', 'old-ayakudi', 'vilvathampatti'],
  },
  {
    slug: 'thamaraikulam',
    name: 'Thamaraikulam',
    shortName: 'Thamaraikulam',
    famousLandmark: 'Historic Lotus Pond Tank, Village Shrine & Agricultural Belt',
    corridorTag: 'Ayakudi-Border Rural Corridor',
    heroImage: '/images/areas/thamaraikulam-lotus-pond.jpg',
    heroAlt: 'Village lotus pond with granite steps and ancient banyan tree in Thamaraikulam',
    heroWhite: 'Dependable Water Delivery in',
    heroAccent: 'Thamaraikulam Village.',
    heroSummary:
      'Direct local supply of 20L RO + UV dispenser cans and sealed bottled water serving Thamaraikulam households, rural businesses, and function hosts.',
    localContext:
      'Literally named for its serene lotus-filled village pond, Thamaraikulam sits near Ayakudi along quiet agrarian roads. Families rely on sealed RO + UV 20L water cans for consistent safe drinking quality across monsoon and summer shifts.',
    terrainNote:
      'Within the immediate ~10 km Palani–Ayakudi service ring, Thamaraikulam orders coordinate rapidly alongside Old Ayakudi and Thattankulam routes.',
    keyBuyers: [
      'Residential streets circling Thamaraikulam pond & village square',
      'Local farming households & milk collection centers',
      'Family ceremonies needing 300ml bottles and eco dining ware',
      'Retail petty shops along the village connector road',
    ],
    nearbySlugs: ['old-ayakudi', 'thattankulam', 'new-ayakudi', 'periyakalayamputhur', 'chinnakalayamputhur'],
  },
  {
    slug: 'chinnakalayamputhur',
    name: 'Chinnakalayamputhur',
    shortName: 'Chinnakalayamputhur',
    famousLandmark: 'Kalayamputhur Twin Village Agricultural Cluster & Stone Heritage',
    corridorTag: 'Kalayamputhur Corridor (~10 km)',
    heroImage: '/images/areas/kalayamputhur-stone-temple.jpg',
    heroAlt: 'Heritage Dravidian stone temple tower and coconut palms in Kalayamputhur belt',
    heroWhite: 'Clean Drinking Water in',
    heroAccent: 'Chinnakalayamputhur.',
    heroSummary:
      '20L RO + UV water cans and sealed 1L, 500ml, and 300ml bottles supplied reliably to Chinnakalayamputhur homes, shops, and festive venues.',
    localContext:
      'Forming part of the historic Kalayamputhur settlement cluster northwest/west of Palani alongside the Shanmuganadhi belt, Chinnakalayamputhur hosts tight-knit rural neighborhoods, agro-trade families, and vibrant temple festivals.',
    terrainNote:
      'Whether supporting everyday kitchen dispensers or community annadhanam meals on areca palm plates, deliveries cover every main street within the ~10 km radius.',
    keyBuyers: [
      'Independent village residences & extended family homes',
      'Small traders, flour mills & agro-input shops',
      'Local temple festival committees & marriage gatherings',
      'Seasonal catering teams operating across the Kalayamputhur belt',
    ],
    nearbySlugs: ['periyakalayamputhur', 'a-kalayamputhur', 'thamaraikulam', 'palani', 'manoor'],
  },
  {
    slug: 'periyakalayamputhur',
    name: 'Periyakalayamputhur',
    shortName: 'Periyakalayamputhur',
    famousLandmark: 'Ancient Dravidian Stone Temples, Stepped Tank & Mandapams',
    corridorTag: 'Heritage Temple Village · Palani Belt',
    heroImage: '/images/areas/kalayamputhur-stone-temple.jpg',
    heroAlt: 'Ancient carved stone temple gopuram and stepped tank in Periyakalayamputhur',
    heroWhite: 'Hygienic Water Service in',
    heroAccent: 'Periyakalayamputhur.',
    heroSummary:
      'Regular 20L RO + UV water cans and event bottle cases delivered from Ayakudi East across Periyakalayamputhur homes, mandapams, and pilgrim stops.',
    localContext:
      'Celebrated for its ancient stone-carved Kailasanathar / heritage shrines and granite temple tank steps, Periyakalayamputhur attracts visitors, wedding parties, and resident families looking for dependable sealed drinking water.',
    terrainNote:
      'Event planners in Periyakalayamputhur often combine 300ml & 500ml bottle pallets with our natural 10-inch and 12-inch areca leaf plates for zero-plastic traditional dining.',
    keyBuyers: [
      'Residents living around Periyakalayamputhur temple & main bazaar street',
      'Wedding mandapams & family ceremony halls hosting regional guests',
      'Temple management & anna-dhanam coordinators',
      'Grocery stores stocking chilled 500ml and 1L bottles',
    ],
    nearbySlugs: ['chinnakalayamputhur', 'a-kalayamputhur', 'palani', 'thamaraikulam', 'manoor'],
  },
  {
    slug: 'pethanaickenpatti',
    name: 'Pethanaickenpatti',
    shortName: 'Pethanaickenpatti',
    famousLandmark: 'Fertile Croplands, Dairy Farms & Palani Connector Roads',
    corridorTag: 'Ayakudi East Agricultural Corridor',
    heroImage: '/images/areas/manoor-paddy-fields.jpg',
    heroAlt: 'Lush green croplands and rural road network serving Pethanaickenpatti near Palani',
    heroWhite: 'Reliable Water Supply in',
    heroAccent: 'Pethanaickenpatti.',
    heroSummary:
      'Scheduled 20L RO + UV water cans and sealed bottles supplied directly from nearby Ayakudi East (624613) to Pethanaickenpatti homes and farms.',
    localContext:
      'Nestled along fertile farming estates just off the Ayakudi corridor, Pethanaickenpatti households and farm teams count on sealed 20L dispenser cans rather than relying solely on fluctuating borewell TDS levels.',
    terrainNote:
      'Direct proximity to New Ayakudi East keeps delivery routing smooth for both daily residential families and large seasonal harvests.',
    keyBuyers: [
      'Family residences across Pethanaickenpatti village lanes',
      'Agricultural holdings, coconut groves & dairy collection sheds',
      'Local provision counters & roadside refreshment stalls',
      'Community celebration hosts booking bottles & eco disposables',
    ],
    nearbySlugs: ['new-ayakudi', 'old-ayakudi', 'erramanaickenpatti', 'thathanaickenpatti', 'mollampatti'],
  },
  {
    slug: 'puliampatti',
    name: 'Puliampatti',
    shortName: 'Puliampatti',
    famousLandmark: 'Tamarind-Lined Rural Junction, Produce Markets & Farm Roads',
    corridorTag: 'Palani ~10 km Rural Junction Route',
    heroImage: '/images/areas/manoor-paddy-fields.jpg',
    heroAlt: 'Tamarind-lined rural road and green fields leading to Puliampatti near Palani',
    heroWhite: 'Trusted Water Cans & Bottles in',
    heroAccent: 'Puliampatti.',
    heroSummary:
      'Clean 20L RO + UV water cans and 1L, 500ml, and 300ml water bottles supplied to Puliampatti households, junction shops, and local functions.',
    localContext:
      'Shaded by mature tamarind trees that give the settlement its name, Puliampatti sits along a well-traveled country road serving agrarian families, local craftsmen, and commuters heading toward Palani and Dindigul routes.',
    terrainNote:
      'Our local ~10 km distribution network covers both individual household can exchanges and multi-case 500ml bottle deliveries for village temple feasts.',
    keyBuyers: [
      'Households throughout Puliampatti main village & surrounding thottam homes',
      'Roadside tea shops, bakeries & provision stores at Puliampatti junction',
      'Village temple Mariamman festival & local wedding hosts',
      'Dairy farmers & harvest crews needing chilled/clean 20L dispensers',
    ],
    nearbySlugs: ['mollampatti', 'manoor', 'thathanaickenpatti', 'new-ayakudi', 'vilvathampatti'],
  },
  {
    slug: 'mollampatti',
    name: 'Mollampatti',
    shortName: 'Mollampatti',
    famousLandmark: 'Open Irrigated Farmlands & Serene Countryside Neighborhoods',
    corridorTag: 'Outer Agricultural Ring (~10 km)',
    heroImage: '/images/areas/manoor-paddy-fields.jpg',
    heroAlt: 'Fertile irrigated farmland and rural landscape in Mollampatti near Palani',
    heroWhite: 'Fresh Drinking Water for',
    heroAccent: 'Mollampatti Homes & Estates.',
    heroSummary:
      'Consistent 20L RO + UV water cans and sealed bottles delivered cleanly across Mollampatti residences, farms, and small commercial establishments.',
    localContext:
      'Surrounded by open agricultural fields and traditional farm wells, Mollampatti offers quiet rural living within comfortable reach of Palani. Sealed 20L dispenser cans provide steady year-round mineral balance for drinking and infant care.',
    terrainNote:
      'Coordinate weekly recurring water refills alongside occasional bulk event orders for ear-piercings, engagements, and family feasts.',
    keyBuyers: [
      'Countryside homes & extended family dwellings in Mollampatti',
      'Farmstead offices & agricultural equipment yards',
      'Local petty stores stocking 1L and 500ml bottles',
      'Family gathering hosts ordering combined water & areca plate kits',
    ],
    nearbySlugs: ['puliampatti', 'thattankulam', 'pethanaickenpatti', 'vilvathampatti', 'old-ayakudi'],
  },
  {
    slug: 'vilvathampatti',
    name: 'Vilvathampatti',
    shortName: 'Vilvathampatti',
    famousLandmark: 'Sacred Vilvam Temple Groves & Surrounding Orchards',
    corridorTag: 'South-Eastern Orchard Belt (~10 km)',
    heroImage: '/images/areas/ayakudi-guava-orchards.jpg',
    heroAlt: 'Green orchard trees and serene rural pathways around Vilvathampatti, Palani belt',
    heroWhite: 'Hygienic Water Supply in',
    heroAccent: 'Vilvathampatti.',
    heroSummary:
      'Doorstep 20L RO + UV water cans and sealed drinking water bottles delivered to Vilvathampatti homes, orchard farms, and village gatherings.',
    localContext:
      'Associated traditionally with bilva/vilvam groves and village shrines, Vilvathampatti neighbors Ayakudi’s lush guava and coconut lands. Residents value dependable sealed drinking water delivered without carrying heavy cans over long distances.',
    terrainNote:
      'Enquiries from Vilvathampatti are routed directly through our nearby Palani Rd, Ayakudi East operations desk.',
    keyBuyers: [
      'Village houses & farm residences in Vilvathampatti',
      'Orchard caretakers & seasonal fruit grading sheds',
      'Temple festival & village community feast organisers',
      'Small rural convenience stores',
    ],
    nearbySlugs: ['old-ayakudi', 'kodaimangalam', 'puliampatti', 'mollampatti', 'erramanaickenpatti'],
  },
  {
    slug: 'manoor',
    name: 'Manoor',
    shortName: 'Manoor',
    famousLandmark: 'Manoor Agricultural Panchayat, Paddy Wetlands & Foothill Horizon',
    corridorTag: 'Northern-Western Rural Belt (~10 km)',
    heroImage: '/images/areas/manoor-paddy-fields.jpg',
    heroAlt: 'Emerald green paddy fields stretching toward foothills in Manoor, Palani',
    heroWhite: 'Reliable Water Delivery Across',
    heroAccent: 'Manoor & Paddy Belt.',
    heroSummary:
      '20L RO + UV drinking water cans and sealed bottles supplied cleanly to Manoor residences, panchayat establishments, mills, and function venues.',
    localContext:
      'Manoor represents a vital agricultural panchayat in the Palani countryside, known for lush wet cultivation fields, rice/agro mills, primary schools, and close-knit village neighborhoods.',
    terrainNote:
      'From single-can home subscriptions to multi-case 300ml bottles for Manoor school programs and weddings, every batch is verified at enquiry.',
    keyBuyers: [
      'Manoor village households & newly developed plots',
      'Modern rice mills, grain depots & dairy cooperatives',
      'Local schools, anganwadis & primary health sub-centres',
      'Village festival & family marriage caterers',
    ],
    nearbySlugs: ['chinnakalayamputhur', 'periyakalayamputhur', 'puliampatti', 'kalikkanaickenpatti', 'palani'],
  },
  {
    slug: 'thathanaickenpatti',
    name: 'Thathanaickenpatti',
    shortName: 'Thathanaickenpatti',
    famousLandmark: 'Palm-Lined Tank Bunds & Rural Junction Settlements',
    corridorTag: 'Ayakudi Outer Ring (~10 km)',
    heroImage: '/images/areas/thamaraikulam-lotus-pond.jpg',
    heroAlt: 'Palm-fringed village tank bund and peaceful countryside in Thathanaickenpatti',
    heroWhite: 'Clean Drinking Water in',
    heroAccent: 'Thathanaickenpatti.',
    heroSummary:
      'Clean 20L RO + UV dispenser water cans and sealed bottles delivered from our Ayakudi East hub to families and shops across Thathanaickenpatti.',
    localContext:
      'Set among palm-lined bunds and fertile smallholdings within the ~10 km service zone, Thathanaickenpatti residents depend on clean 20L RO + UV water for daily kitchen cooking, tea, and family hydration.',
    terrainNote:
      'Connected cleanly to Ayakudi East and Neikarapatti roads, enabling coordinated weekday drops and weekend function supply.',
    keyBuyers: [
      'Family residences across Thathanaickenpatti village quarters',
      'Rural shops, milk booths & agricultural workspaces',
      'Local family events requiring 500ml/300ml water packs',
      'Hosts pairing drinking water with eco sugarcane bagasse plates',
    ],
    nearbySlugs: ['pethanaickenpatti', 'erramanaickenpatti', 'neikarapatti', 'new-ayakudi', 'puliampatti'],
  },
  {
    slug: 'erramanaickenpatti',
    name: 'Erramanaickenpatti',
    shortName: 'Erramanaickenpatti',
    famousLandmark: 'Red-Soil Orchards, Poultry/Dairy Farms & Country Roads',
    corridorTag: 'East-Ayakudi Rural Belt (~10 km)',
    heroImage: '/images/areas/ayakudi-guava-orchards.jpg',
    heroAlt: 'Red-soil orchards and farming country roads in Erramanaickenpatti near Ayakudi',
    heroWhite: 'Scheduled Water Supply in',
    heroAccent: 'Erramanaickenpatti.',
    heroSummary:
      'Reliable 20L RO + UV dispenser cans and sealed 1L, 500ml, and 300ml water bottles serving Erramanaickenpatti homes, farms, and poultry/dairy operations.',
    localContext:
      'Characterized by productive red-soil orchards, livestock farms, and calm village streets right beyond Ayakudi East, Erramanaickenpatti benefits directly from our close-range Palani Rd dispatch corridor.',
    terrainNote:
      'Clean mineral-balanced RO + UV water protects both household families and farm teams working through warm Dindigul summer afternoons.',
    keyBuyers: [
      'Village homes & red-soil farm bungalows in Erramanaickenpatti',
      'Poultry, dairy & orchard operational staff quarters',
      'Small retail counters stocking 1L & 500ml sealed bottles',
      'Local ceremonies booking bottled water + wooden cutlery/areca kits',
    ],
    nearbySlugs: ['new-ayakudi', 'pethanaickenpatti', 'thathanaickenpatti', 'neikarapatti', 'vilvathampatti'],
  },
  {
    slug: 'kalikkanaickenpatti',
    name: 'Kalikkanaickenpatti',
    shortName: 'Kalikkanaickenpatti',
    famousLandmark: 'Banana & Guava Gardens along the Ayakudi–Palani Belt',
    corridorTag: 'Ayakudi-Palani Intermediate Belt',
    heroImage: '/images/areas/new-ayakudi-palani-rd.jpg',
    heroAlt: 'Rural connector road flanked by gardens and distant hills near Kalikkanaickenpatti',
    heroWhite: 'Pure Water Cans Delivered to',
    heroAccent: 'Kalikkanaickenpatti.',
    heroSummary:
      'Direct local delivery of 20L RO + UV water cans and sealed bottles for Kalikkanaickenpatti homes, agro-businesses, and family functions.',
    localContext:
      'Set amidst lush banana plantations and guava plots connecting Ayakudi with surrounding rural wards, Kalikkanaickenpatti balances quiet family households with busy harvest transport movement.',
    terrainNote:
      'Conveniently positioned within our core local loop (~10 km), making routine 20L can exchange simple and dependable.',
    keyBuyers: [
      'Families living across Kalikkanaickenpatti main and cross lanes',
      'Banana/guava wholesale packers & loading crews',
      'Neighborhood tea shops & small convenience kiosks',
      'Birthday, housewarming & wedding family hosts',
    ],
    nearbySlugs: ['old-ayakudi', 'new-ayakudi', 'manoor', 'thamaraikulam', 'palani'],
  },
  {
    slug: 'neikarapatti',
    name: 'Neikarapatti',
    shortName: 'Neikarapatti',
    famousLandmark: 'Historic Weaving Townlet, Palani–Dindigul Corridor & Mandapams',
    corridorTag: 'East Gateway Commercial Townlet',
    heroImage: '/images/areas/lakshmipuram-bazaar-street.jpg',
    heroAlt: 'Commercial market street and mandapam hub in Neikarapatti near Palani',
    heroWhite: 'Trusted Water Supply Across',
    heroAccent: 'Neikarapatti & Highway Belt.',
    heroSummary:
      '20L RO + UV water cans and sealed 1L, 500ml, and 300ml bottles delivered reliably along the Neikarapatti corridor just east of Ayakudi.',
    localContext:
      'Traditionally noted for handloom heritage, highway commerce, educational campuses, and busy market corners linking Palani and Oddanchatram corridors, Neikarapatti sees high residential and small-business demand for crisp drinking water.',
    terrainNote:
      'Located right along the eastern stretch from Ayakudi East (624613), Neikarapatti bakeries, hotels, and marriage halls also pair water delivery with bulk food-packing cartons and cake boxes.',
    keyBuyers: [
      'Townlet homes, weaving workshops & commercial bazaar shops',
      'Highway bakeries, tiffin hotels & juice corners',
      'Kalyana mandapams & college/school campus functions',
      'Supermarkets & stores stocking 1L/500ml drinking water bottles',
    ],
    nearbySlugs: ['new-ayakudi', 'erramanaickenpatti', 'thathanaickenpatti', 'kodaimangalam', 'old-ayakudi'],
  },
  {
    slug: 'kavalapatti',
    name: 'Kavalapatti',
    shortName: 'Kavalapatti',
    famousLandmark: 'Foothill Scenic Settlement & Traditional Irrigation Bund',
    corridorTag: 'Foothill Residential Pocket (~10 km)',
    heroImage: '/images/areas/sivagiripatti-idumban-hill.jpg',
    heroAlt: 'Scenic hill view over calm water and coconut palms near Kavalapatti',
    heroWhite: 'Fresh Water Cans Delivered in',
    heroAccent: 'Kavalapatti.',
    heroSummary:
      'Hygienic 20L RO + UV water cans and sealed bottles delivered cleanly across Kavalapatti family residences, farms, and local shops.',
    localContext:
      'Positioned close to scenic rocky hills and tranquil rural bunds near Sivagiripatti and Balasamudram, Kavalapatti enjoys fresh foothill air alongside close connectivity to Palani town schools and markets.',
    terrainNote:
      'Steady residential delivery runs keep both elderly parents at home and commuting families stocked with verified RO + UV drinking water.',
    keyBuyers: [
      'Family residences & newly developed foothill plots in Kavalapatti',
      'Smallholder coconut/farm households & livestock keepers',
      'Local neighborhood shops stocking sealed 500ml & 1L bottles',
      'Community feast & domestic puja hosts',
    ],
    nearbySlugs: ['sivagiripatti', 'balasamudram', 'kodaimangalam', 'adivaram', 'palani'],
  },
  {
    slug: 'a-kalayamputhur',
    name: 'A. Kalayamputhur',
    shortName: 'A. Kalayamputhur',
    famousLandmark: 'Shanmuganadhi Riverbank Gardens & Historic Temple Town Ward',
    corridorTag: 'Kalayamputhur–Palani Town Border (~10 km)',
    heroImage: '/images/areas/kalayamputhur-stone-temple.jpg',
    heroAlt: 'Historic temple precinct and lush coconut groves in A. Kalayamputhur near Palani',
    heroWhite: 'Reliable Water Supply in',
    heroAccent: 'A. Kalayamputhur.',
    heroSummary:
      'Clean 20L RO + UV drinking water cans and sealed 1L, 500ml, and 300ml bottles delivered throughout A. Kalayamputhur homes, shops, and venues.',
    localContext:
      'Sitting along the western-northwest approach of Palani near the Shanmuganadhi banks and renowned Kalayamputhur temples, A. Kalayamputhur connects historic residential quarters with riverside gardens and suburban plots.',
    terrainNote:
      'Regular local runs handle everything from daily kitchen dispenser cans to large temple festival bottle & areca plate supply orders.',
    keyBuyers: [
      'Residential streets & riverside garden homes across A. Kalayamputhur',
      'Temples, pilgrim inns & function mandapams in the Kalayamputhur ward',
      'Local convenience stores, clinics & coaching centers',
      'Catering contractors serving traditional seated feasts',
    ],
    nearbySlugs: ['periyakalayamputhur', 'chinnakalayamputhur', 'palani', 'adivaram', 'manoor'],
  },
];

export const waterServiceAreas = AREA_DEFINITIONS.map((area) => ({
  ...area,
  route: `/water-delivery-${area.slug}/`,
  seoTitle: `Water Delivery in ${area.name} | 20L RO + UV Cans & Bottles | SS Water Supply`,
  seoDescription: `Drinking water supply in ${area.name} near ${area.famousLandmark}. 20L RO + UV cans and 1L, 500ml, 300ml water bottles dispatched from Palani Rd, New, Ayakudi East 624613.`,
  gallery: [
    { src: area.heroImage, caption: `${area.name}: ${area.famousLandmark}` },
    ...SHARED_CORRIDOR_GALLERY,
  ],
  faqs: [
    {
      q: `How do I order 20L RO + UV water cans or bottles for delivery in ${area.name}?`,
      a: `Submit an enquiry through our Water Supply contact route specifying "${area.name}" and your preferred pack size (20L dispenser cans or 1L, 500ml, 300ml bottles). Dispatches are coordinated from our base at Palani Rd, New, Ayakudi East, Tamil Nadu 624613.`,
    },
    {
      q: `What landmarks or zones in ${area.name} are covered?`,
      a: `Our ~10 km Palani local water belt covers residences, shops, clinics, and function venues around ${area.famousLandmark} and adjoining streets in ${area.name}. Final street access is confirmed on enquiry.`,
    },
    {
      q: `Which bottle and can formats are available in ${area.name}?`,
      a: `You can enquire for 20L RO + UV returnable water cans for homes/offices, 1 Litre bottles for retail and travel, 500ml bottles for events and meetings, and compact 300ml bottles for ceremonies and hospitality counters.`,
    },
    {
      q: `Can wedding hosts or shops in ${area.name} combine drinking water with eco-friendly plates or packaging?`,
      a: `Yes. Many families and shops in ${area.name} pair local drinking water delivery with areca leaf plates (4" to 12"), sugarcane bagasse 3CP/4CP trays, paper cups, meal boxes, and cake boxes.`,
    },
    {
      q: `Do you accept outside-Palani or All-India requests for eco tableware alongside ${area.name} water orders?`,
      a: `Drinking water delivery is focused within the Palani & Ayakudi East (~10 km) belt including ${area.name}. Eco-friendly tableware and food-service packaging, however, can be enquired for bulk shipment anywhere across India.`,
    },
  ],
}));

export function getWaterServiceAreaBySlug(slug) {
  return waterServiceAreas.find((a) => a.slug === slug);
}
