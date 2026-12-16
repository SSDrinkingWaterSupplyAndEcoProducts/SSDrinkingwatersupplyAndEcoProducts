import React from 'react';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import { businessConfig } from '../config/businessConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title={`Privacy Policy | ${businessConfig.shortName}`}
        description={`Draft privacy policy describing how enquiry details are handled on the ${businessConfig.shortName} website.`}
        canonicalPath="/privacy-policy/"
      />
      <CenteredHero
        bgImage="/images/areas/new-ayakudi-palani-rd.jpg"
        bgAlt="Ayakudi East dispatch corridor"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        eyebrow="Informational Legal Draft"
        titleWhite="Privacy"
        titleAccent="Policy."
        description={`Describes how enquiry fields are prepared on the ${businessConfig.shortName} static website.`}
      />
      <section className="py-14 md:py-20 bg-obsidian text-ink-light">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="p-4 bg-obsidian-elevated border border-cobalt/40 text-xs text-ink-mutedLight rounded-[2px]">
            Draft Notice: This document is a practical draft prepared to reflect the website&apos;s current static enquiry functionality and should be reviewed and finalized by the business owner before formal commercial publication.
          </div>
          <h2 className="font-display text-3xl font-extrabold text-white">Policy Details</h2>
          <div className="space-y-5 text-sm sm:text-base text-ink-mutedLight leading-relaxed">
            <p>
              This Privacy Policy outlines how {businessConfig.businessName} (Palani Rd, New, Ayakudi East, Tamil Nadu 624613) handles information entered by visitors using this website.
            </p>
            <h2 className="font-display text-xl font-bold text-white pt-2">
              1. Information You Enter in Enquiry Forms
            </h2>
            <p>
              The Contact &amp; Enquiries form collects your name, phone number, optional email address, product or service selection, quantity notes, and delivery location solely to format your enquiry message for WhatsApp, email (`mailto:`), or clipboard sharing directly by you.
            </p>
            <h2 className="font-display text-xl font-bold text-white pt-2">
              2. How Enquiry Information Is Used
            </h2>
            <p>
              Details you transmit via WhatsApp, email, or phone are used exclusively to respond to local Palani drinking water delivery requests, All-India eco-product bulk quotations, or event management consultations.
            </p>
            <h2 className="font-display text-xl font-bold text-white pt-2">
              3. Business Details Pending Owner Confirmation
            </h2>
            <p>
              Contact email, phone number, and privacy contact details are maintained in the central business configuration and should be verified by the business owner prior to formal launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsConditionsPage() {
  return (
    <>
      <SeoHead
        title={`Terms and Conditions | ${businessConfig.shortName}`}
        description={`Draft terms and conditions for product enquiries, local Palani water delivery, and All-India eco packaging quotes at ${businessConfig.shortName}.`}
        canonicalPath="/terms-and-conditions/"
      />
      <CenteredHero
        bgImage="/images/areas/palani-hills-hero.jpg"
        bgAlt="Palani hillside skyline"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]}
        eyebrow="Informational Legal Draft"
        titleWhite="Terms &"
        titleAccent="Conditions."
        description={`General terms for product enquiries, 25 Palani ~10 km water routes, and All-India bulk quotes.`}
      />
      <section className="py-14 md:py-20 bg-obsidian text-ink-light">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="p-4 bg-obsidian-elevated border border-cobalt/40 text-xs text-ink-mutedLight rounded-[2px]">
            Draft Notice: These draft terms summarize website enquiry usage and require review and confirmation by the business owner prior to commercial launch.
          </div>
          <h2 className="font-display text-3xl font-extrabold text-white">
            Enquiry &amp; Service Terms
          </h2>
          <div className="space-y-5 text-sm sm:text-base text-ink-mutedLight leading-relaxed">
            <p>
              By accessing this website operated for {businessConfig.businessName} at Palani Rd, New, Ayakudi East, Tamil Nadu 624613, you agree to the general informational terms below.
            </p>
            <h2 className="font-display text-xl font-bold text-white pt-2">
              1. Informational Catalogue &amp; Quotations
            </h2>
            <p>
              Product listings across this website serve as an informational catalogue. Exact availability, carton counts, pricing, and applicable taxes are confirmed solely via direct quotation upon enquiry.
            </p>
            <h2 className="font-display text-xl font-bold text-white pt-2">
              2. Distribution Scope
            </h2>
            <p>
              Drinking water supply (20L RO + UV cans and 1L, 500ml, and 300ml bottles) serves Palani, Ayakudi East, and surrounding areas within approximately 10 km. Eco-friendly disposable and food-service products are supplied across India subject to agreed transport and quotation terms. Event management coverage is confirmed per venue.
            </p>
            <h2 className="font-display text-xl font-bold text-white pt-2">
              3. Illustrative Photography
            </h2>
            <p>
              Unless marked as supplied directly by the business, product and event setup photographs are illustrative visual references. Final packaging finish, dimensions, and event setup details are confirmed prior to dispatch or booking.
            </p>
            <h2 className="font-display text-xl font-bold text-white pt-2">
              4. Jurisdiction Placeholder
            </h2>
            <p>
              Governing jurisdiction: {businessConfig.legal.jurisdictionNote}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
