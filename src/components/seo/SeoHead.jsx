import { useEffect } from 'react';
import { businessConfig } from '../../config/businessConfig';
import { waterServiceAreas } from '../../data/waterServiceAreas';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function SeoHead({
  title,
  description,
  keywords = 'SS Water Supply & Eco Products, ro water can near me, palani water supply, ro can near me, ro water cane near me, water can supplier in palani, 20 litre water can delivery palani, drinking water supplier palani, 20l water jar near me, water supply for hotels palani, water bottle supplier palani, bulk drinking water supplier palani, water delivery for marriage function, drinking water wholesale palani, 20L RO UV water cans Palani, bottled water Ayakudi East, eco friendly tableware All India, areca leaf plates wholesale, sugarcane bagasse plates, biodegradable food packaging, catering disposables, event management Palani',
  canonicalPath = '/',
  ogImage = '/images/areas/palani-hills-hero.jpg',
  schemaData = null,
  noindex = false,
  pageType = 'WebPage',
}) {
  useEffect(() => {
    const configuredBase = businessConfig.siteUrl.replace(/\/$/, '');
    const baseUrl =
      configuredBase.endsWith('.example') && typeof window !== 'undefined'
        ? window.location.origin
        : configuredBase;
    const fullTitle = title || businessConfig.shortName;
    const desc = description || businessConfig.tagline;
    const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${baseUrl}${cleanPath}`;
    const absoluteImage = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', desc);
    upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'author', businessConfig.businessName);
    upsertMeta(
      'name',
      'robots',
      noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    );
    upsertMeta('name', 'geo.region', 'IN-TN');
    upsertMeta('name', 'geo.placename', 'Ayakudi East, Palani, Tamil Nadu 624613');
    upsertMeta('name', 'geo.position', '10.4494;77.5476');
    upsertMeta('name', 'ICBM', '10.4494, 77.5476');

    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('property', 'og:image:alt', fullTitle);
    upsertMeta('property', 'og:site_name', businessConfig.shortName);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', desc);
    upsertMeta('name', 'twitter:image', absoluteImage);

    upsertLink('canonical', canonicalUrl);

    const existingJsonLd = document.getElementById('ss-structured-data');
    if (existingJsonLd) existingJsonLd.remove();

    const orgId = `${baseUrl}/#organization`;
    const websiteId = `${baseUrl}/#website`;
    const webpageId = `${canonicalUrl}#webpage`;

    const baseOrganization = {
      '@type': 'LocalBusiness',
      '@id': orgId,
      name: businessConfig.businessName,
      alternateName: businessConfig.shortName,
      description: businessConfig.tagline,
      url: baseUrl,
      logo: `${baseUrl}/images/SS_Logo.jpeg`,
      image: `${baseUrl}/images/areas/palani-hills-hero.jpg`,
      ...(businessConfig.contact.email ? { email: businessConfig.contact.email } : {}),
      ...(businessConfig.contact.phoneHref ? { telephone: businessConfig.contact.phoneHref } : {}),
      ...(businessConfig.contact.structuredAddress
        ? {
            address: {
              '@type': 'PostalAddress',
              ...businessConfig.contact.structuredAddress,
            },
          }
        : {}),
      knowsAbout: [
        'Drinking Water Supply',
        '20L RO + UV Water Cans',
        'Bottled Drinking Water (1L, 500ml, 300ml)',
        'Areca Leaf Plates and Bowls (Pakku Mattai)',
        'Sugarcane Bagasse Plates and 3CP / 4CP Compartment Trays',
        'Biodegradable PLA and Cara Food Tableware',
        '650ml Meal Boxes, Chutney Cups and Pizza Boxes',
        'Cake Boxes and Bakery Packaging',
        'Wooden and Bamboo Disposable Cutlery',
        'Event Management and Function Arrangements',
      ],
      areaServed: [
        ...waterServiceAreas.map((a) => ({
          '@type': 'Place',
          name: `${a.name}, Palani Region, Tamil Nadu`,
        })),
        {
          '@type': 'Country',
          name: 'India (Eco-Friendly Tableware & Food Packaging Wholesale)',
        },
      ],
    };

    const websiteEntity = {
      '@type': 'WebSite',
      '@id': websiteId,
      url: baseUrl,
      name: businessConfig.shortName,
      publisher: { '@id': orgId },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${baseUrl}/products/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    };

    const webPageEntity = {
      '@type': pageType,
      '@id': webpageId,
      url: canonicalUrl,
      name: fullTitle,
      description: desc,
      inLanguage: 'en-IN',
      isPartOf: { '@id': websiteId },
      about: { '@id': orgId },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'dl', 'h2'],
      },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: absoluteImage,
      },
    };

    const extraEntities = (Array.isArray(schemaData) ? schemaData : schemaData ? [schemaData] : []).map(
      (item) => {
        if (!item || typeof item !== 'object') return item;
        const { ['@context']: _ctx, ...rest } = item;
        return rest;
      }
    );

    const payload = {
      '@context': 'https://schema.org',
      '@graph': [baseOrganization, websiteEntity, webPageEntity, ...extraEntities],
    };

    const script = document.createElement('script');
    script.id = 'ss-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload);
    document.head.appendChild(script);
  }, [title, description, canonicalPath, ogImage, schemaData, noindex, pageType]);

  return null;
}
