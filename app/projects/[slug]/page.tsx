import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { projects } from '../../../src/data/projects.js';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: 'Project Not Found — Kavya Agrawal' };

  return {
    title: `${project.title} — Kavya Agrawal | ${project.category} Architecture`,
    description: `${project.whatItIs || project.tagline} ${project.measurableCapability || ''}`,
    alternates: {
      canonical: `https://kavyagrawal.dev/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Kavya Agrawal`,
      description: project.whatItIs || project.tagline,
      url: `https://kavyagrawal.dev/projects/${project.slug}`,
      images: ['https://kavyagrawal.dev/og-image.jpg'],
    },
  };
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `https://kavyagrawal.dev/projects/${project.slug}#software`,
    name: project.title,
    headline: project.tagline,
    description: project.description || project.whatItIs,
    applicationCategory: project.applicationCategory || 'BusinessApplication',
    operatingSystem: project.operatingSystem || 'Web Browser, Windows, macOS, Linux',
    url: project.liveUrl !== '#' ? project.liveUrl : `https://kavyagrawal.dev/projects/${project.slug}`,
    offers: {
      '@type': 'Offer',
      price: project.offers?.price || '0',
      priceCurrency: project.offers?.priceCurrency || 'USD',
      availability: 'https://schema.org/OnlineOnly',
    },
    featureList: project.features || [],
    author: { '@id': 'https://kavyagrawal.dev/#person' },
    publisher: { '@id': 'https://kavyagrawal.dev/#organization' },
    programmingLanguage: project.tech || [],
    keywords: (project.tags || []).concat(project.tech || []).join(', '),
  };

  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#F5F5F7]">
      <Script
        id={`software-schema-${project.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      <header className="border-b border-white/10 backdrop-blur-md bg-[#0B0C10]/80 sticky top-0 z-20">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between" aria-label="Main Navigation">
          <Link href="/" className="font-bold text-xl tracking-tight text-[#F5C518]">Kavya Agrawal</Link>
          <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition">About</Link></li>
            <li><Link href="/projects" className="text-white font-semibold">Projects</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <div className="mb-8">
          <Link href="/projects" className="text-xs text-gray-400 hover:text-white transition flex items-center gap-1.5">
            ← Back to all projects
          </Link>
        </div>

        <section aria-label="Project Header" className="mb-12">
          <span className="text-xs font-mono text-[#F5C518] uppercase tracking-wider mb-2 block">{project.category}</span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-4">{project.title}</h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">{project.tagline}</p>

          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            {project.liveUrl && project.liveUrl !== '#' && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg bg-[#F5C518] text-black">
                Launch Live App ↗
              </a>
            )}
            {project.githubUrl && project.githubUrl !== '#' && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg bg-white/5 border border-white/10 text-white">
                View GitHub Repository ↗
              </a>
            )}
          </div>
        </section>

        {/* ── Answer-First Entity Definition Block ── */}
        <section aria-label="Entity Architecture Specification" className="p-8 rounded-2xl bg-white/[0.02] border border-[#F5C518]/30 mb-12">
          <h2 className="text-xl font-bold text-[#F5C518] mb-4">Entity Architecture &amp; System Metrics</h2>
          <div className="space-y-3 text-sm text-gray-300 leading-relaxed">
            <p><strong className="text-white">What it is:</strong> {project.whatItIs || project.description}</p>
            <p><strong className="text-white">Who it's for:</strong> {project.whoItsFor || 'Modern engineering and product teams.'}</p>
            <p><strong className="text-white">Measurable capability:</strong> {project.measurableCapability || 'High performance and scalable architecture.'}</p>
            <p><strong className="text-white">Role:</strong> {project.role}</p>
          </div>
        </section>

        {/* ── Problem & Solution Matrix ── */}
        <section aria-label="Problem and Solution" className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <article className="p-6 rounded-xl bg-white/[0.02] border border-white/10">
            <h3 className="font-semibold text-amber-400 mb-3">🎯 The Problem</h3>
            <p className="text-sm text-gray-300 leading-relaxed">{project.problem}</p>
          </article>
          <article className="p-6 rounded-xl bg-white/[0.02] border border-white/10">
            <h3 className="font-semibold text-[#F5C518] mb-3">✅ The Engineering Solution</h3>
            <p className="text-sm text-gray-300 leading-relaxed">{project.solution}</p>
          </article>
        </section>

        {/* ── Features List ── */}
        <section aria-label="Core Features" className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Core Architectural Features</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.features.map((feat) => (
              <li key={feat} className="p-4 rounded-lg bg-white/[0.01] border border-white/5 text-sm text-gray-300 flex items-start gap-2">
                <span className="text-[#F5C518] font-bold">✓</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Tech Stack ── */}
        <section aria-label="Tech Stack">
          <h2 className="text-2xl font-bold text-white mb-6">Technologies Used</h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="px-3.5 py-1.5 rounded-lg bg-[#F5C518]/10 text-[#F5C518] border border-[#F5C518]/20 text-xs font-mono">
                {t}
              </span>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
