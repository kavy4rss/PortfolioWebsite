import { Helmet } from 'react-helmet-async';
import Hero from '../components/sections/Hero';
import SkillsMarquee from '../components/sections/SkillsMarquee';
import ServicesOverview from '../components/sections/ServicesOverview';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import FAQSection from '../components/sections/FAQSection';
import CTASection from '../components/sections/CTASection';
import {
  personSchema,
  organizationSchema,
  professionalServiceSchema,
  websiteSchema,
  profilePageSchema,
  projectItemListSchema,
  faqSchema,
} from '../lib/schema';
import { SITE_URL, OG_IMAGES, DEFAULT_TITLE, DEFAULT_DESCRIPTION } from '../seo.config';
import { projects } from '../data/projects';
import { faqs } from '../data/faqs';

export default function Home() {
  const hasStaticGraph =
    typeof document !== 'undefined' &&
    Boolean(document.querySelector('script[data-static-graph="home"]'));

  return (
    <>
      <Helmet>
        <title>{DEFAULT_TITLE}</title>
        <meta name="description" content={DEFAULT_DESCRIPTION} />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:title" content={DEFAULT_TITLE} />
        <meta property="og:description" content={DEFAULT_DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGES.home.url} />
        <meta property="og:image:alt" content={OG_IMAGES.home.alt} />
        <meta property="og:site_name" content="Kavya Agrawal Portfolio" />
        <meta property="og:locale" content="en_IN" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@kavyagrawal" />
        <meta name="twitter:creator" content="@kavyagrawal" />
        <meta name="twitter:title" content={DEFAULT_TITLE} />
        <meta name="twitter:description" content={DEFAULT_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGES.home.url} />
        <meta name="twitter:image:alt" content={OG_IMAGES.home.alt} />

        {/* JSON-LD Schemas (skip when index.html static @graph is already mounted to avoid duplicate @id entities) */}
        {!hasStaticGraph && (
          <script type="application/ld+json">{JSON.stringify(personSchema())}</script>
        )}
        {!hasStaticGraph && (
          <script type="application/ld+json">{JSON.stringify(organizationSchema())}</script>
        )}
        {!hasStaticGraph && (
          <script type="application/ld+json">{JSON.stringify(professionalServiceSchema())}</script>
        )}
        {!hasStaticGraph && (
          <script type="application/ld+json">{JSON.stringify(websiteSchema())}</script>
        )}
        {!hasStaticGraph && (
          <script type="application/ld+json">{JSON.stringify(profilePageSchema())}</script>
        )}
        {!hasStaticGraph && (
          <script type="application/ld+json">{JSON.stringify(projectItemListSchema(projects))}</script>
        )}
        {!hasStaticGraph && (
          <script type="application/ld+json">{JSON.stringify(faqSchema(faqs))}</script>
        )}
      </Helmet>

      <main id="main-content">
        <Hero />
        <SkillsMarquee />
        <ServicesOverview />
        <FeaturedProjects />
        <FAQSection />
        <CTASection />
      </main>
    </>
  );
}
