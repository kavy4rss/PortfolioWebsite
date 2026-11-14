import Script from 'next/script';

export default function StructuredData() {
  const masterGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': 'https://kavyagrawal.dev/#person',
        name: 'Kavya Agrawal',
        alternateName: ['Kavy Agrawal', 'Kavya Agrawal Developer', 'theycallmeaskavya'],
        jobTitle: 'Principal Full-Stack Software Engineer & B2B SaaS Architect',
        url: 'https://kavyagrawal.dev',
        image: 'https://kavyagrawal.dev/og-image.jpg',
        email: 'kavyagrawalrss@gmail.com',
        telephone: '+91-9000000000',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Civil Lines',
          addressLocality: 'Kanpur',
          addressRegion: 'Uttar Pradesh',
          postalCode: '208001',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 26.4499,
          longitude: 80.3319,
        },
        sameAs: [
          'https://github.com/kavy4rss',
          'https://www.linkedin.com/in/kavy-agrawal-471739367/',
          'https://x.com/kavyagrawal',
          'https://www.instagram.com/theycallmeaskavya',
        ],
        knowsAbout: [
          'React 18',
          'Next.js 14 App Router',
          'TypeScript',
          'Node.js',
          'Python',
          'FastAPI',
          'Flutter & Dart',
          'PostgreSQL',
          'MongoDB',
          'Redis',
          'Qdrant Vector Database',
          'Firebase & Supabase',
          'B2B SaaS Architecture',
          'Multi-Tenant Database Design',
          'Payment Gateway Integration',
          'Stripe',
          'Razorpay',
          'Chrome Extension Manifest V3',
          'Generative AI Engineering',
          'Gemini API',
          'Gemini Nano',
          'Generative Engine Optimization',
          'Docker',
          'AWS',
        ],
        worksFor: {
          '@id': 'https://kavyagrawal.dev/#organization',
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://kavyagrawal.dev/#organization',
        name: 'Kavya Agrawal Software Engineering',
        alternateName: ['Kavya Agrawal SaaS Architecture', 'VectorCyb Labs'],
        url: 'https://kavyagrawal.dev',
        logo: 'https://kavyagrawal.dev/favicon.svg',
        image: 'https://kavyagrawal.dev/og-image.jpg',
        founder: { '@id': 'https://kavyagrawal.dev/#person' },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Civil Lines',
          addressLocality: 'Kanpur',
          addressRegion: 'Uttar Pradesh',
          postalCode: '208001',
          addressCountry: 'IN',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'kavyagrawalrss@gmail.com',
          telephone: '+91-9000000000',
          contactType: 'customer support',
          areaServed: 'Worldwide',
          availableLanguage: ['English', 'Hindi'],
        },
        sameAs: [
          'https://github.com/kavy4rss',
          'https://www.linkedin.com/in/kavy-agrawal-471739367/',
          'https://x.com/kavyagrawal',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://kavyagrawal.dev/#website',
        name: 'Kavya Agrawal Portfolio & SaaS Architecture',
        url: 'https://kavyagrawal.dev',
        description:
          'Official Portfolio of Kavya Agrawal — Principal Full Stack Developer, B2B SaaS Architect and React Specialist.',
        author: { '@id': 'https://kavyagrawal.dev/#person' },
        publisher: { '@id': 'https://kavyagrawal.dev/#organization' },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ProfilePage',
        '@id': 'https://kavyagrawal.dev/#profilepage',
        url: 'https://kavyagrawal.dev',
        name: 'Kavya Agrawal — Developer Portfolio & SaaS Architecture',
        about: { '@id': 'https://kavyagrawal.dev/#person' },
        mainEntity: { '@id': 'https://kavyagrawal.dev/#person' },
      },
      {
        '@type': 'ItemList',
        '@id': 'https://kavyagrawal.dev/#project-list',
        name: 'Software Engineering & SaaS Projects Portfolio',
        numberOfItems: 4,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'VectorCyb',
            url: 'https://kavyagrawal.dev/projects/vectorcyb',
            item: {
              '@type': 'SoftwareApplication',
              '@id': 'https://kavyagrawal.dev/projects/vectorcyb#software',
              name: 'VectorCyb',
              headline: 'AI Vector Search & Automated Cybersecurity Intelligence SaaS Platform',
              description:
                'VectorCyb is an enterprise AI vector search and automated cybersecurity intelligence SaaS platform designed to detect API vulnerabilities, anomalous vector embeddings, and LLM prompt injections in real time.',
              applicationCategory: 'SecurityApplication',
              operatingSystem: 'Web Browser, Linux, macOS, Windows',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                availability: 'https://schema.org/OnlineOnly',
              },
              featureList: [
                'High-throughput vector anomaly detection with Qdrant & pgvector',
                'Sub-15ms vector search queries across multi-million node embedding indexes',
                'Automated LLM prompt injection and jailbreak mitigation filters',
                'Role-based access control (RBAC) with encrypted audit logging',
              ],
              author: { '@id': 'https://kavyagrawal.dev/#person' },
              publisher: { '@id': 'https://kavyagrawal.dev/#organization' },
            },
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Freelancer CRM',
            url: 'https://kavyagrawal.dev/projects/freelancer-crm',
            item: {
              '@type': 'SoftwareApplication',
              '@id': 'https://kavyagrawal.dev/projects/freelancer-crm#software',
              name: 'Freelancer CRM',
              headline:
                'Intelligent SaaS Business Command Center for Independent Developers & Agencies',
              description:
                'Freelancer CRM is an intelligent multi-tenant SaaS command center consolidating client lifecycle management, automated invoicing, and project accounting into a unified dashboard.',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web Browser, Chrome OS, macOS, Windows',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                availability: 'https://schema.org/OnlineOnly',
              },
              featureList: [
                'Interactive drag-and-drop Kanban task board powered by dnd-kit',
                'Real-time financial analytics and project budget tracking',
                'Automated PDF invoice generation and EmailJS reminders',
                'Multi-tenant data model simulation with offline caching',
              ],
              author: { '@id': 'https://kavyagrawal.dev/#person' },
              publisher: { '@id': 'https://kavyagrawal.dev/#organization' },
            },
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Signal Scout',
            url: 'https://kavyagrawal.dev/projects/signal-scout',
            item: {
              '@type': 'SoftwareApplication',
              '@id': 'https://kavyagrawal.dev/projects/signal-scout#software',
              name: 'Signal Scout',
              headline:
                'On-Device AI Social Media Content Credibility Analyzer (Manifest V3)',
              description:
                'Signal Scout is a privacy-first Chrome Extension (Manifest V3) that scores social media content credibility in real time directly within LinkedIn and X feeds.',
              applicationCategory: 'BrowserExtension',
              operatingSystem: 'Chrome OS, Windows, macOS, Linux',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                availability: 'https://schema.org/OnlineOnly',
              },
              featureList: [
                'Real-time content credibility scoring in social feeds',
                'Zero-latency on-device AI inference with Google Gemini Nano',
                'Cloud fallback to Gemini 1.5 Flash API',
                'Chrome Extension Manifest V3 compliance',
              ],
              author: { '@id': 'https://kavyagrawal.dev/#person' },
              publisher: { '@id': 'https://kavyagrawal.dev/#organization' },
            },
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Funnel Fix Pro',
            url: 'https://kavyagrawal.dev/projects/funnelfixpro',
            item: {
              '@type': 'SoftwareApplication',
              '@id': 'https://kavyagrawal.dev/projects/funnelfixpro#software',
              name: 'Funnel Fix Pro',
              headline:
                'AI-Driven Lead Qualification & Revenue Operations Showcase Platform',
              description:
                'Funnel Fix Pro is an AI-driven revenue operations and lead qualification SaaS showcase platform auditing sales funnels and automating conversion scoring.',
              applicationCategory: 'MarketingApplication',
              operatingSystem: 'Web Browser',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                availability: 'https://schema.org/OnlineOnly',
              },
              featureList: [
                'Interactive 3D BentoGrid showcase layout',
                'Mock AI Lead Audit generator with Zod validation',
                'Dynamic educational knowledge hub & filters',
                'Lead-to-cash analytics visualization with Recharts',
              ],
              author: { '@id': 'https://kavyagrawal.dev/#person' },
              publisher: { '@id': 'https://kavyagrawal.dev/#organization' },
            },
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://kavyagrawal.dev/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Who is Kavya Agrawal?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Kavya Agrawal (also known as Kavy Agrawal) is a principal full-stack software engineer and B2B SaaS architect based in Kanpur, Uttar Pradesh, India. He builds production-grade React and Next.js web platforms, cross-platform mobile apps with Flutter, and distributed cloud backends with Node.js, Python, and PostgreSQL for global clients.',
            },
          },
          {
            '@type': 'Question',
            name: 'What technologies and frameworks does Kavya Agrawal specialize in?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Kavya specializes in React 18, Next.js 14 (App Router), TypeScript, Node.js, Python (FastAPI), Flutter/Dart, PostgreSQL, MongoDB, Redis, and Qdrant vector database. He possesses specialized expertise in multi-tenant SaaS architecture, payment gateway integrations (Stripe, Razorpay), Chrome Extension Manifest V3 development, and on-device AI engineering with Google Gemini Nano.',
            },
          },
          {
            '@type': 'Question',
            name: 'What SaaS products and software applications has Kavya Agrawal built?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Kavya has architected and shipped high-performance applications including VectorCyb (enterprise AI vector search and cybersecurity SaaS), Freelancer CRM (intelligent freelance operations command center with Kanban and invoice automation), Signal Scout (privacy-first on-device AI credibility Chrome extension), Funnel Fix Pro (interactive lead-to-cash agency platform), Craft Stock Manager (offline-first FIFO inventory Micro-SaaS), and SafeGuard AI (mobile scam and phishing interceptor built with Flutter).',
            },
          },
          {
            '@type': 'Question',
            name: 'What is VectorCyb and what does it do?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'VectorCyb is an enterprise AI vector search and automated cybersecurity intelligence SaaS platform built with Next.js 14, FastAPI, Qdrant, and PostgreSQL. It indexes security telemetry into high-dimensional vector spaces to detect API vulnerabilities, anomalous embeddings, and LLM prompt injections with sub-15ms query latencies.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is Kavya Agrawal available for freelance projects or contract work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, Kavya is actively available for freelance software contracts, full-stack B2B SaaS architecture consulting, and full-time remote developer positions worldwide.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do I contact or hire Kavya Agrawal?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You can reach Kavya directly through the contact form on this website (https://kavyagrawal.dev/contact), email kavyagrawalrss@gmail.com, or connect on LinkedIn (linkedin.com/in/kavy-agrawal-471739367) and GitHub (github.com/kavy4rss).',
            },
          },
        ],
      },
    ],
  };

  return (
    <Script
      id="structured-data-master-graph"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(masterGraph) }}
    />
  );
}
