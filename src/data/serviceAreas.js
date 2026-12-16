/**
 * Editable Service Areas Configuration.
 *
 * Confirmed dispatch hub: Palani Rd, New, Ayakudi East, Tamil Nadu 624613.
 * Keep Palani (~10 km) water coverage strictly separate from All-India eco-product
 * distribution and unconfirmed event service areas.
 */

export const serviceAreasConfig = {
  waterSupply: {
    primaryTown: 'Palani & Ayakudi East',
    dispatchAddress: 'Palani Rd, New, Ayakudi East, Tamil Nadu 624613',
    radiusLabel: 'Palani, Ayakudi East & Surrounding Areas (approximately 10 km)',
    confirmedLocalities: [
      {
        name: 'Ayakudi East & Palani Road Belt (624613)',
        status: 'confirmed',
        notes: 'Confirmed base location at Palani Rd, New, Ayakudi East, Tamil Nadu 624613 for local drinking water supply.',
      },
      {
        name: 'Palani Town & Surrounding ~10 km Radius',
        status: 'confirmed',
        notes: 'Local delivery coverage for 20L RO + UV water cans and 1L, 500ml, and 300ml bottles extending approximately 10 km.',
      },
    ],
    editableLocalities: [
      {
        name: 'Palani Municipal & Temple Surroundings',
        status: 'proposed',
        notes: 'Within ~10 km radius of Palani Rd, Ayakudi East; confirm exact street delivery schedule on enquiry.',
      },
      {
        name: 'Palani Bus Stand & Commercial Bazaar',
        status: 'proposed',
        notes: 'Commercial retail and lodge belt; confirm daily can slot on enquiry.',
      },
      {
        name: 'New Ayakudi & Old Ayakudi Residential Stretches',
        status: 'proposed',
        notes: 'Immediate neighbourhood around PIN 624613; confirm household refill days on enquiry.',
      },
      {
        name: 'Dindigul Road & Railway Station Stretch',
        status: 'proposed',
        notes: 'Proposed locality within local ~10 km radius; subject to route confirmation.',
      },
      {
        name: 'Udumalpet Road & College Corridor',
        status: 'proposed',
        notes: 'Proposed locality within local ~10 km radius; subject to route confirmation.',
      },
      {
        name: 'Neikarapatti & Adjacent Localities',
        status: 'proposed',
        notes: 'Proposed surrounding belt; confirm exact ~10 km coverage during water enquiry.',
      },
    ],
  },

  ecoProductsAllIndia: {
    coverageLabel: 'All India Supply',
    summary:
      'Eco-friendly tableware, biodegradable plates, paper products, food-packing containers, bakery boxes, cutlery, and household disposables are supplied across India against confirmed bulk and trade enquiries.',
    shippingEditableFields: {
      dispatchLocation: 'Palani Rd, New, Ayakudi East, Tamil Nadu 624613 (Dispatch hub)',
      transportModes: 'Transport / parcel / logistics options confirmed during quotation',
      minimumOrderNotes: 'Confirmed per product category and carton packing at enquiry stage',
      leadTimeNotes: 'Shared after order quantity and destination verification',
    },
  },

  eventManagement: {
    coverageConfirmed: false,
    coverageLabel: 'Coverage Confirmed Per Venue',
    summary:
      'Event management services and function arrangements are planned around customer requirements. Exact service cities and travel coverage are confirmed individually upon enquiry.',
    editableServiceRegions: [
      {
        region: 'Palani, Ayakudi & Nearby Function Venues',
        status: 'editable-placeholder',
        notes: 'Confirm venue distance and event date directly during consultation.',
      },
    ],
  },
};
