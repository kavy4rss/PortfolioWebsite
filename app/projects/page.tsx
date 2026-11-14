import type { Metadata } from 'next';
import Link from 'next/link';
import { projects } from '../../src/data/projects.js';

export const metadata: Metadata = {
  title: 'Projects — Kavya Agrawal | SaaS Architecture, AI & Web Applications',
  description:
    'Explore software projects and SaaS applications engineered by Kavya Agrawal: VectorCyb cybersecurity AI, Freelancer CRM, Signal Scout Chrome extension, and Flutter mobile apps.',
  alternates: {
    canonical: 'https://kavyagrawal.dev/projects',
  },
  openGraph: {
    title: 'Projects — Kavya Agrawal | SaaS Architecture, AI & Web Applications',
    description:
      'Explore software projects and SaaS applications engineered by Kavya Agrawal: VectorCyb cybersecurity AI, Freelancer CRM, Signal Scout Chrome extension, and Flutter mobile apps.',
    url: 'https://kavyagrawal.dev/projects',
    images: ['https://kavyagrawal.dev/og-image.jpg'],
  },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#F5F5F7]">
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

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <section aria-label="Portfolio Catalog Header" className="mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#F5C518] mb-3">Software Portfolio</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Software Projects &amp; <span className="text-[#F5C518]">SaaS Applications</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-base leading-relaxed">
            Curated catalog of production-grade SaaS platforms, on-device AI extensions, mobile applications, and web architectures engineered with Next.js, React, and Flutter.
          </p>
        </section>

        <section aria-label="Projects List" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#F5C518]/50 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono text-[#F5C518] uppercase tracking-wider">{project.category}</span>
                  {project.comingSoon && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">Coming Soon</span>
                  )}
                </div>

                <h2 className="text-xl font-bold text-white mb-2">
                  <Link href={`/projects/${project.slug}`} className="hover:text-[#F5C518] transition">
                    {project.title}
                  </Link>
                </h2>

                <p className="text-xs text-gray-400 mb-4 italic leading-relaxed">
                  {project.tagline}
                </p>

                <div className="text-xs text-gray-300 space-y-2 mb-6">
                  <p><strong className="text-white">What it is:</strong> {project.whatItIs || project.description}</p>
                  <p><strong className="text-white">Who it's for:</strong> {project.whoItsFor || 'Modern product & engineering teams.'}</p>
                  <p><strong className="text-white">Measurable:</strong> {project.measurableCapability || 'High performance and scalable architecture.'}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-gray-400 border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold">
                <Link href={`/projects/${project.slug}`} className="text-[#F5C518] hover:underline">
                  Case Study →
                </Link>
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                    Live Demo ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
