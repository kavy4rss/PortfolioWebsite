// ─── JSON-LD Structured Data Schema Builders for Google & AI Search (GEO) ───
import {
  SITE_URL,
  SITE_NAME,
  PERSON_NAME,
  ALTERNATE_NAME,
  JOB_TITLE,
  SOCIAL_PROFILES,
  EMAIL,
  PHONE,
  LOCATION,
  OG_IMAGE,
  KNOWS_ABOUT,
} from '../seo.config';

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
    alternateName: [ALTERNATE_NAME, 'Kavya Agrawal Developer', 'Kavy Agrawal'],
    jobTitle: JOB_TITLE,
    url: SITE_URL,
    image: OG_IMAGE,
    email: EMAIL,
    telephone: PHONE,
    address: {
      '@type': 'PostalAddress',
      streetAddress: LOCATION.street,
      addressLocality: LOCATION.city,
      addressRegion: LOCATION.region,
      postalCode: LOCATION.postalCode,
      addressCountry: LOCATION.country,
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
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    image: OG_IMAGE,
    founder: {
      '@id': `${SITE_URL}/#person`,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: LOCATION.street,
      addressLocality: LOCATION.city,
      addressRegion: LOCATION.region,
      postalCode: LOCATION.postalCode,
      addressCountry: LOCATION.country,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: EMAIL,
      telephone: PHONE,
      contactType: 'customer support',
      areaServed: 'Worldwide',
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [
      SOCIAL_PROFILES.github,
      SOCIAL_PROFILES.linkedin,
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
    url: SITE_URL,
    description: `Official Portfolio of ${PERSON_NAME} — Principal Full Stack Developer, B2B SaaS Architect and React Specialist.`,
    author: {
      '@id': `${SITE_URL}/#person`,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'ReadAction',
      target: `${SITE_URL}/projects`,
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
    url: SITE_URL,
    name: `${PERSON_NAME} — Developer Portfolio & SaaS Architecture`,
    description:
      'Official portfolio of Kavya Agrawal showcasing B2B SaaS platforms, full-stack web apps, Flutter mobile apps, and AI engineering work.',
    dateCreated: '2024-01-15',
    dateModified: '2026-12-18',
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

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/projects/${project.slug}#software`,
    name: project.title,
    headline: project.tagline,
    description: project.description || project.whatItIs,
    applicationCategory: project.applicationCategory || 'BusinessApplication',
    operatingSystem: project.operatingSystem || 'Web Browser, Windows, macOS, Linux',
    url: projectUrl,
    screenshot: project.screenshot || OG_IMAGE,
    offers: {
      '@type': 'Offer',
      price: project.offers?.price || '0',
      priceCurrency: project.offers?.priceCurrency || 'USD',
      availability: project.offers?.availability || 'https://schema.org/OnlineOnly',
    },
    featureList: project.features || [],
    author: {
      '@id': `${SITE_URL}/#person`,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    programmingLanguage: project.tech || [],
    keywords: (project.tags || []).concat(project.tech || []).join(', '),
    ...(project.githubUrl && project.githubUrl !== '#' ? { codeRepository: project.githubUrl } : {}),
  };
}

/**
 * ItemList Schema: Ordered catalog of software engineering & SaaS projects
 * for rich snippets, LLM cataloging, and Perplexity/SearchGPT entity resolution.
 */
export function projectItemListSchema(projectsList) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}/#project-list`,
    name: 'Software Engineering & SaaS Projects Portfolio',
    description: `Curated collection of SaaS products, web platforms, and mobile applications engineered by ${PERSON_NAME}.`,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: projectsList.length,
    itemListElement: projectsList.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.title,
      url: `${SITE_URL}/projects/${project.slug}`,
      item: softwareApplicationSchema(project),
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
export function faqSchema(faqsList) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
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
      numberOfItems: conceptsList.length,
      itemListElement: conceptsList.map((concept, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: concept.title,
        url: concept.liveUrl,
        item: {
          '@type': 'CreativeWork',
          name: concept.title,
          description: concept.summary,
          url: concept.liveUrl,
          image: `${SITE_URL}${concept.thumbnail}`,
          keywords: [concept.category, ...(concept.tags || [])].join(', '),
          creator: {
            '@id': `${SITE_URL}/#person`,
          },
        },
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
