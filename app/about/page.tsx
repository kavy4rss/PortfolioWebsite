import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Kavya Agrawal | Principal Full Stack Engineer & SaaS Architect',
  description:
    'Kavya Agrawal is a principal full-stack software engineer and B2B SaaS architect based in Kanpur, Uttar Pradesh, India. Learn about his engineering philosophy, tech stack (React, Next.js, Flutter, Python, Go), and software portfolio.',
  alternates: {
    canonical: 'https://kavyagrawal.dev/about',
  },
  openGraph: {
    title: 'About Kavya Agrawal | Principal Full Stack Engineer & SaaS Architect',
    description:
      'Kavya Agrawal is a principal full-stack developer and B2B SaaS architect based in Kanpur, India, specializing in React, Next.js, Flutter, and distributed cloud systems.',
    url: 'https://kavyagrawal.dev/about',
    images: ['https://kavyagrawal.dev/og-image.jpg'],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#F5F5F7]">
      <header className="border-b border-white/10 backdrop-blur-md bg-[#0B0C10]/80 sticky top-0 z-20">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between" aria-label="Main Navigation">
          <Link href="/" className="font-bold text-xl tracking-tight text-[#F5C518]">Kavya Agrawal</Link>
          <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/about" className="text-white font-semibold">About</Link></li>
            <li><Link href="/projects" className="hover:text-white transition">Projects</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <section aria-label="About Kavya Agrawal">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#F5C518] mb-3">Principal Engineer Profile</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-8">
            About <span className="text-[#F5C518]">Kavya Agrawal</span>
          </h1>

          <div className="space-y-6 text-gray-300 text-lg leading-relaxed mb-12">
            <p>
              <strong>What he is:</strong> Kavya Agrawal is a principal full-stack software engineer and B2B SaaS architect headquartered in Civil Lines, Kanpur, Uttar Pradesh, India. He builds scalable digital products combining modern web frameworks (React 18, Next.js 14 App Router), cross-platform mobile engineering (Flutter &amp; Dart), and cloud infrastructure (Node.js, Python, PostgreSQL, Qdrant).
            </p>
            <p>
              <strong>Engineering philosophy:</strong> Software must be fast, resilient, and intuitive. From architecting sub-15ms vector anomaly search engines to zero-latency on-device AI Chrome extensions (Gemini Nano), Kavya ensures systems scale effortlessly under enterprise workloads.
            </p>
          </div>
        </section>

        <section aria-label="Technical Proficiencies" className="border-t border-white/10 pt-12 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-white">Technical Proficiencies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-400">
            <article className="p-6 rounded-xl bg-white/[0.02] border border-white/10">
              <h3 className="font-semibold text-white mb-2">Frontend &amp; Architecture</h3>
              <p>Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Three.js, GSAP, Radix UI, Shadcn UI.</p>
            </article>
            <article className="p-6 rounded-xl bg-white/[0.02] border border-white/10">
              <h3 className="font-semibold text-white mb-2">Backend &amp; Cloud</h3>
              <p>Node.js, Express, Python, FastAPI, Go, PostgreSQL, Qdrant Vector DB, Redis, Docker, AWS, Netlify, Vercel.</p>
            </article>
            <article className="p-6 rounded-xl bg-white/[0.02] border border-white/10">
              <h3 className="font-semibold text-white mb-2">Mobile Engineering</h3>
              <p>Flutter, Dart 3.2+, Riverpod, SQLite/Hive local storage, iOS and Android native platform integration.</p>
            </article>
            <article className="p-6 rounded-xl bg-white/[0.02] border border-white/10">
              <h3 className="font-semibold text-white mb-2">AI &amp; GEO</h3>
              <p>Google Gemini Nano on-device, Gemini 1.5 Flash API, Chrome Manifest V3, Generative Engine Optimization.</p>
            </article>
          </div>
        </section>

        <section aria-label="Verified Credentials" className="border-t border-white/10 pt-12">
          <h2 className="text-2xl font-bold mb-6 text-white">Location &amp; Global Availability</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            Operating from Civil Lines, Kanpur, Uttar Pradesh, India, Kavya works with clients globally across US, UK, and European time zones.
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/projects" className="px-6 py-3 rounded-lg bg-[#F5C518] text-black">Explore Projects</Link>
            <Link href="/contact" className="px-6 py-3 rounded-lg bg-white/5 border border-white/10 text-white">Contact Kavya</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
