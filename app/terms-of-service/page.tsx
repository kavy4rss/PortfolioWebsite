import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service — Kavya Agrawal',
  description: 'Terms of Service governing the use of Kavya Agrawal portfolio website and software consulting services.',
  alternates: {
    canonical: 'https://kavyagrawal.dev/terms-of-service',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#F5F5F7]">
      <header className="border-b border-white/10 backdrop-blur-md bg-[#0B0C10]/80 sticky top-0 z-20">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between" aria-label="Main Navigation">
          <Link href="/" className="font-bold text-xl tracking-tight text-[#F5C518]">Kavya Agrawal</Link>
          <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition">About</Link></li>
            <li><Link href="/projects" className="hover:text-white transition">Projects</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <article className="prose prose-invert max-w-none">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#F5C518] mb-3">Legal</p>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Terms of Service</h1>
          <p className="text-xs text-gray-500 mb-8">Last updated: November 2026</p>

          <section className="space-y-4 text-sm text-gray-300 leading-relaxed">
            <h2 className="text-xl font-bold text-white mt-8 mb-3">1. Agreement to Terms</h2>
            <p>By accessing kavyagrawal.dev, you agree to be bound by these Terms of Service. If you do not agree, please discontinue use of this site.</p>

            <h2 className="text-xl font-bold text-white mt-8 mb-3">2. Intellectual Property</h2>
            <p>All source code, software architectures, branding, and written documentation authored by Kavya Agrawal are proprietary property unless explicitly licensed under open-source licenses (MIT/Apache 2.0) on GitHub.</p>

            <h2 className="text-xl font-bold text-white mt-8 mb-3">3. Software Consulting Agreements</h2>
            <p>Custom software engineering, B2B SaaS architecture, and consulting services are governed by bespoke client service agreements and statement of work (SOW) documents.</p>

            <h2 className="text-xl font-bold text-white mt-8 mb-3">4. Contact Information</h2>
            <p>For inquiries regarding these terms, email kavyagrawalrss@gmail.com.</p>
          </section>
        </article>
      </main>
    </div>
  );
}
