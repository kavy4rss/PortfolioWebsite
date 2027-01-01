// ─── JSON-LD Structured Data Schema Builders for Google & AI Search (GEO) ───
import {
  SITE_URL,
  SITE_NAME,
  PERSON_NAME,
  BUSINESS_NAME,
  JOB_TITLE,
  SOCIAL_PROFILES,
  EMAIL,
  PHONE,
  LOCATION,
  OG_IMAGE,
  KNOWS_ABOUT,
} from '../seo.config';

/**
 * Shared brand logo ImageObject used by Organization and ProfessionalService.
 */
function logoImageObject() {
  return {
    '@type': 'ImageObject',
    '@id': `${SITE_URL}/#logo`,
    url: `${SITE_URL}/logo.png`,
    contentUrl: `${SITE_URL}/logo.png`,
    width: 512,
    height: 512,
    caption: `${PERSON_NAME} Software Engineering`,
  };
}

/**
 * Ensure JSON-LD datetime fields always include time and timezone offset (ISO 8601).
 */
function toIsoDateTime(value) {
  if (!value) return value;
  const s = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return `${s}T00:00:00+05:30`;
  return s;
}

/**
 * Normalize country values to a 2-letter ISO string for PostalAddress.addressCountry.
 */
function normalizeCountryCode(country) {
  if (typeof country === 'string' && country.trim()) return country.trim();
  if (country && typeof country === 'object' && typeof country.name === 'string') {
    return country.name.trim();
  }
  return 'IN';
}

/**
 * Person Schema: Comprehensive entity definition with verified credentials,
 * geolocation, sameAs profiles, and technical knowledge graph links.
 */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: PERSON_NAME,
    alternateName: ['Kavya Agrawal Developer', 'Kavya Agrawal'],
    jobTitle: JOB_TITLE,
    url: `${SITE_URL}/`,
    image: OG_IMAGE,
    telephone: PHONE,
    address: {
      '@type': 'PostalAddress',
      ...(LOCATION.street ? { streetAddress: LOCATION.street } : {}),
      addressLocality: LOCATION.city,
      addressRegion: LOCATION.region,
      postalCode: LOCATION.postalCode,
      addressCountry: normalizeCountryCode(LOCATION.country),
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: LOCATION.latitude,
      longitude: LOCATION.longitude,
    },
    sameAs: [
      SOCIAL_PROFILES.github,
      SOCIAL_PROFILES.linkedin,
      SOCIAL_PROFILES.twitter,
      SOCIAL_PROFILES.instagram,
    ],
    knowsAbout: KNOWS_ABOUT,
    worksFor: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

/**
 * Organization Schema: Connects the personal brand and engineering practice
 * to an authoritative entity with contact point, logo, and founder credentials.
 */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: `${PERSON_NAME} Software Engineering`,
    alternateName: ['Kavya Agrawal SaaS Architecture', 'VectorCyb Labs'],
    description:
      'Software engineering and B2B SaaS architecture practice founded by Kavya Agrawal, building production React, Next.js, Flutter, and AI systems.',
    url: `${SITE_URL}/`,
    logo: logoImageObject(),
    image: OG_IMAGE,
    founder: {
      '@id': `${SITE_URL}/#person`,
    },
    telephone: PHONE,
    address: {
      '@type': 'PostalAddress',
      ...(LOCATION.street ? { streetAddress: LOCATION.street } : {}),
      addressLocality: LOCATION.city,
      addressRegion: LOCATION.region,
      postalCode: LOCATION.postalCode,
      addressCountry: normalizeCountryCode(LOCATION.country),
    },
    contactPoint: {
      '@type': 'ContactPoint',
      url: `${SITE_URL}/contact`,
      telephone: PHONE,
      contactType: 'customer support',
      areaServed: {
        '@type': 'Place',
        name: 'Worldwide',
      },
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [
      SOCIAL_PROFILES.github,
      SOCIAL_PROFILES.linkedin,
      SOCIAL_PROFILES.instagram,
      SOCIAL_PROFILES.twitter,
    ],
  };
}

/**
 * WebSite Schema: Canonical root site metadata with author reference.
 */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: `Official Portfolio of ${PERSON_NAME} — Principal Full Stack Developer, B2B SaaS Architect and React Specialist.`,
    author: {
      '@id': `${SITE_URL}/#person`,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  };
}

/**
 * ProfilePage Schema: Represents the portfolio page itself, establishing
 * Kavya Agrawal as the primary topic entity.
 */
export function profilePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profilepage`,
    url: `${SITE_URL}/`,
    name: `${PERSON_NAME} — Developer Portfolio & SaaS Architecture`,
    description:
      'Official portfolio of Kavya Agrawal showcasing B2B SaaS platforms, full-stack web apps, Flutter mobile apps, and AI engineering work.',
    dateCreated: '2024-01-15T00:00:00+05:30',
    dateModified: '2026-12-28T00:00:00+05:30',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '#hero-summary', '#faq-heading'],
    },
    about: {
      '@id': `${SITE_URL}/#person`,
    },
    mainEntity: {
      '@id': `${SITE_URL}/#person`,
    },
  };
}

/**
 * SoftwareApplication Schema: Strongly typed schema for SaaS platforms & Apps
 * (e.g., VectorCyb, Freelancer CRM, Signal Scout) with category, OS, offers, and featureList.
 */
export function softwareApplicationSchema(project) {
  const projectUrl = project.liveUrl && project.liveUrl !== '#'
    ? project.liveUrl
    : `${SITE_URL}/projects/${project.slug}`;
  const screenshotUrl = project.screenshot
    ? project.screenshot
    : project.thumbnail
      ? `${SITE_URL}${project.thumbnail}`
      : project.ogImage
        ? `${SITE_URL}${project.ogImage}`
        : OG_IMAGE;

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${SITE_URL}/projects/${project.slug}#work`,
    name: project.title,
    headline: project.tagline,
    description: project.metaDescription || project.description || project.whatItIs,
    genre: project.category || 'Software Engineering',
    url: projectUrl,
    image: screenshotUrl,
    author: {
      '@id': `${SITE_URL}/#person`,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    keywords: (project.tags || []).concat(project.tech || []).join(', '),
    ...(project.datePublished ? { datePublished: toIsoDateTime(project.datePublished) } : {}),
    ...(project.dateModified ? { dateModified: toIsoDateTime(project.dateModified) } : {}),
    ...(project.githubUrl && project.githubUrl !== '#' ? { sameAs: project.githubUrl } : {}),
  };
}

/**
 * ItemList Schema: Ordered summary-page catalog of software engineering & SaaS
 * projects with strictly unique position, @id, name, and canonical detail URL.
 */
export function projectItemListSchema(projectsList, listId = `${SITE_URL}/#project-list`) {
  const seenSlugs = new Set();
  const uniqueProjects = projectsList.filter((project) => {
    if (!project?.slug || seenSlugs.has(project.slug)) return false;
    seenSlugs.add(project.slug);
    return true;
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': listId,
    name: 'Software Engineering & SaaS Projects Portfolio',
    description: `Curated collection of SaaS products, web platforms, and mobile applications engineered by ${PERSON_NAME}.`,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: uniqueProjects.length,
    itemListElement: uniqueProjects.map((project, index) => ({
      '@type': 'ListItem',
      '@id': `${SITE_URL}/projects/${project.slug}#listitem`,
      position: index + 1,
      name: project.title,
      url: `${SITE_URL}/projects/${project.slug}`,
    })),
  };
}

/**
 * BreadcrumbList Schema: Structural hierarchy for Google Search navigation snippets.
 */
export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * FAQPage Schema: Q&A markup for answer engines (Perplexity, SearchGPT, Claude, Gemini).
 */
export function faqSchema(faqsList, id = `${SITE_URL}/#faq`) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: faqsList.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };
}

/**
 * BlogPosting Schema: Valid Article markup for /blog/[slug] buyer guides.
 */
export function blogPostingSchema(post) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.metaDescription,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    datePublished: toIsoDateTime(post.publishedAt),
    dateModified: toIsoDateTime(post.updatedAt || post.publishedAt),
    author: {
      '@id': `${SITE_URL}/#person`,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    image: post.ogImage ? `${SITE_URL}${post.ogImage}` : OG_IMAGE,
    keywords: (post.tags || []).join(', '),
    inLanguage: 'en-IN',
  };
}

/**
 * Work Case Study Schema: Honest CreativeWork markup for /work/[slug].
 */
export function workCaseStudySchema(item) {
  const url = `${SITE_URL}/work/${item.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${url}#case-study`,
    name: item.title,
    headline: item.headline,
    description: item.metaDescription,
    url,
    genre: item.category,
    author: {
      '@id': `${SITE_URL}/#person`,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    keywords: (item.techStack || []).join(', '),
    image: item.thumbnail ? `${SITE_URL}${item.thumbnail}` : OG_IMAGE,
    ...(item.liveUrl && item.liveUrlVerified ? { sameAs: item.liveUrl } : {}),
  };
}

/**
 * ProfessionalService Schema: Local SEO entity for Kanpur website,
 * mobile app, and custom software / SaaS development queries.
 */
export function professionalServiceSchema(priceRange = '₹₹') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#localbusiness`,
    name: BUSINESS_NAME,
    alternateName: [PERSON_NAME, 'Kavya Agrawal Kanpur'],
    description:
      'Custom website development, cross-platform Flutter mobile app development, and B2B SaaS engineering in Kalyanpur, Kanpur, Uttar Pradesh, India.',
    url: `${SITE_URL}/`,
    image: OG_IMAGE,
    logo: logoImageObject(),
    telephone: PHONE,
    priceRange,
    address: {
      '@type': 'PostalAddress',
      ...(LOCATION.street ? { streetAddress: LOCATION.street } : {}),
      addressLocality: LOCATION.city,
      addressRegion: LOCATION.region,
      postalCode: LOCATION.postalCode,
      addressCountry: normalizeCountryCode(LOCATION.country),
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: LOCATION.latitude,
      longitude: LOCATION.longitude,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Kanpur Nagar' },
      { '@type': 'City', name: 'Kanpur' },
      { '@type': 'State', name: 'Uttar Pradesh' },
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '20:00',
      },
    ],
    founder: { '@id': `${SITE_URL}/#person` },
    sameAs: [
      SOCIAL_PROFILES.github,
      SOCIAL_PROFILES.linkedin,
      SOCIAL_PROFILES.twitter,
      SOCIAL_PROFILES.instagram,
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software, Website, App & AI Design Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Website Development in Kanpur',
            url: `${SITE_URL}/web-developer-kanpur`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Mobile App Development in Kanpur & Uttar Pradesh',
            url: `${SITE_URL}/app-developer-kanpur`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Software & B2B SaaS Development',
            url: `${SITE_URL}/saas-software-kanpur`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AI Graphic Design & Visual Branding in Kanpur & UP',
            url: `${SITE_URL}/graphic-designer-kanpur`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'E-Commerce Website Development in Kanpur',
            url: `${SITE_URL}/services/ecommerce-website-kanpur`,
          },
        },
      ],
    },
  };
}

/**
 * Hub Service Schema: Explicit Service entity for top-level canonical service hubs
 * (/web-developer-kanpur, /app-developer-kanpur, /saas-software-kanpur, /graphic-designer-kanpur)
 * linking cleanly back to #localbusiness and #person.
 */
export function hubServiceSchema({
  path,
  name,
  serviceType,
  description,
  areaServed = ['Kanpur Nagar', 'Kanpur', 'Uttar Pradesh', 'India'],
  offers,
}) {
  const url = `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: {
      '@id': `${SITE_URL}/#localbusiness`,
    },
    areaServed: areaServed.map((area) => ({
      '@type':
        area === 'India'
          ? 'Country'
          : area === 'Uttar Pradesh'
            ? 'State'
            : /district|nagar/i.test(area)
              ? 'AdministrativeArea'
              : 'City',
      name: area,
    })),
    ...(offers ? { offers } : {}),
  };
}

/**
 * Service Schema: Individual dedicated service landing page markup.
 */
export function serviceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services/${service.slug}#service`,
    name: service.schemaName || service.title,
    serviceType: service.serviceType,
    description: service.metaDescription,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      '@id': `${SITE_URL}/#localbusiness`,
    },
    areaServed: service.areaServed || ['Kanpur', 'Uttar Pradesh', 'India', 'Worldwide'],
  };
}

/**
 * Client Concepts Schema: CollectionPage + ItemList for /client-concepts
 */
export function clientConceptsCollectionSchema(conceptsList = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/client-concepts#collection`,
    url: `${SITE_URL}/client-concepts`,
    name: 'Client Concepts — Kavya Agrawal',
    description:
      'Websites and web apps designed and built for real businesses as live portfolio concepts.',
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
    author: {
      '@id': `${SITE_URL}/#person`,
    },
    mainEntity: {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/client-concepts#itemlist`,
      name: 'Client Concept Websites & Applications',
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: conceptsList.length,
      itemListElement: conceptsList.map((concept, index) => ({
        '@type': 'ListItem',
        '@id': `${SITE_URL}/client-concepts#${concept.slug}`,
        position: index + 1,
        name: concept.title,
        url: concept.liveUrl,
      })),
    },
  };
}

/**
 * Master Graph Schema: Unifies Person, Organization, WebSite, ProfilePage,
 * ItemList of Projects, and FAQPage into a single linked Knowledge Graph.
 */
export function masterGraphSchema(projectsList = [], faqsList = []) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      personSchema(),
      organizationSchema(),
      websiteSchema(),
      profilePageSchema(),
      ...(projectsList.length > 0 ? [projectItemListSchema(projectsList)] : []),
      ...(faqsList.length > 0 ? [faqSchema(faqsList)] : []),
    ],
  };
}
