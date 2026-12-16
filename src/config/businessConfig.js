/**
 * Central Business Configuration for SS Water Supply & Eco Products.
 *
 * Update contact numbers, logo file path, business hours, and service area
 * confirmations here. Components read strictly from this file so no unverified
 * contact details or claims are hardcoded across pages.
 */

export const businessConfig = {
  businessName: 'SS WATER SUPPLY & ECO PRODUCTS',
  shortName: 'SS Water Supply & Eco Products',
  siteUrl: 'https://sswatersupplyecoproducts.example', // Replace with live domain before deployment
  tagline: 'Local Drinking Water in Palani & Eco-Friendly Food-Service Packaging Across India',

  // Logo configuration:
  // Place supplied logo file in /public/images/logo.png (or .svg) and set src: '/images/logo.png'
  // Leave src as null to display the temporary typographic wordmark.
  logo: {
    src: '/images/SS_Logo.jpeg',
    alt: 'SS Water Supply & Eco Products logo',
    width: 140,
    height: 93,
  },

  // Contact details
  contact: {
    phoneDisplay: '+91 96775 40740',
    phoneHref: '+919677540740',
    whatsappNumber: '919677540740',
    email: null,
    addressLines: [
      'Palani Rd, New, Ayakudi East',
      'Tamil Nadu 624613',
    ],
    structuredAddress: {
      streetAddress: 'Palani Rd, New, Ayakudi East',
      addressLocality: 'Ayakudi East',
      addressRegion: 'Tamil Nadu',
      postalCode: '624613',
      addressCountry: 'IN',
    },
    googleMapsUrl: null, // Example: 'https://maps.google.com/?q=...'
    businessHours: null, // Example: 'Monday - Saturday: 8:00 AM - 8:00 PM'
    socialUrls: {
      instagram: null,
      facebook: null,
      youtube: null,
    },
  },

  // Distribution & coverage statements
  distribution: {
    waterCoverageTitle: 'Palani & Surrounding Areas (~10 km)',
    waterCoverageSummary:
      'Local drinking water supply covering Palani town and surrounding areas within approximately 10 km radius.',
    ecoCoverageTitle: 'All India Supply',
    ecoCoverageSummary:
      'Bulk and trade enquiries for areca leaf, sugarcane bagasse, biodegradable, paper, food-packing, bakery, cutlery, and household disposables accepted across India.',
    eventCoverageTitle: 'Coverage Confirmation Pending',
    eventCoverageSummary:
      'Event management and function requirement service locations are editable and confirmed directly during enquiry.',
  },

  // Legal review flags
  legal: {
    ownerReviewPending: true,
    jurisdictionNote: 'Palani / Tamil Nadu, India (pending final legal review by business owner)',
  },
};

export function hasConfirmedPhone() {
  return Boolean(businessConfig.contact.phoneDisplay && businessConfig.contact.phoneHref);
}

export function hasConfirmedWhatsApp() {
  return Boolean(businessConfig.contact.whatsappNumber);
}

export function hasConfirmedEmail() {
  return Boolean(businessConfig.contact.email);
}

export function buildWhatsAppUrl(messageText) {
  if (!hasConfirmedWhatsApp()) return null;
  const encoded = encodeURIComponent(messageText);
  return `https://wa.me/${businessConfig.contact.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoUrl(subject, body) {
  if (!hasConfirmedEmail()) return null;
  return `mailto:${businessConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
