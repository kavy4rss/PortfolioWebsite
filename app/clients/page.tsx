import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Clients & Partnerships — Kavya Agrawal | Web Development & SaaS Case Studies',
  description:
    'Kavya Agrawal partners with enterprises, schools, and venture-backed startups to deliver high-performance web applications, including Saraswati Gyan Mandir Inter College (SGMIC).',
  alternates: {
    canonical: 'https://kavyagrawal.dev/clients',
  },
  openGraph: {
    title: 'Clients & Partnerships — Kavya Agrawal',
    description:
      'Web solutions and SaaS architectures delivered for schools, businesses, and enterprises by Kavya Agrawal — Principal Full Stack Developer.',
    url: 'https://kavyagrawal.dev/clients',
    images: ['https://kavyagrawal.dev/og-image.jpg'],
  },
};

export default function ClientsPage() {
  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#F5F5F7]">
      <header className="border-b border-white/10 backdrop-blur-md bg-[#0B0C10]/80 sticky top-0 z-20">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between" aria-label="Main Navigation">
          <Link href="/" className="font-bold text-xl tracking-tight text-[#F5C518]">Kavya Agrawal</Link>
          <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition">About</Link></li>
            <li><Link href="/projects" className="hover:text-white transition">Projects</Link></li>
            <li><Link href="/clients" className="text-white font-semibold">Clients</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <section aria-label="Client Case Studies Header" className="mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#F5C518] mb-3">Enterprise &amp; Institutional Partnerships</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Client Collaborations &amp; <span className="text-[#F5C518]">Case Studies</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-base leading-relaxed">
            Partnering with schools, businesses, and enterprises to build high-performance web applications, modern digital portals, and seamless user experiences.
          </p>
        </section>

        <section aria-label="Featured Client Case Study" className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 mb-12">
          <div className="mb-6">
            <span className="text-xs font-mono text-[#F5C518] uppercase tracking-wider block mb-2">Featured Institutional Case Study</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Saraswati Gyan Mandir Inter College (SGMIC)
            </h2>
            <p className="text-sm text-gray-300 italic">
              Digital transformation portal for a premier educational institution in Kanpur, Uttar Pradesh.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-gray-300 mb-8">
            <article className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <h3 className="font-semibold text-white mb-1">Dual-Language Architecture</h3>
              <p className="text-gray-400 text-xs">Seamless English and Hindi language toggles ensuring accessibility for all parents and students.</p>
            </article>
            <article className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <h3 className="font-semibold text-white mb-1">Digital Admissions Workflow</h3>
              <p className="text-gray-400 text-xs">Structured 3-step admission application workflow reducing front-desk administrative overhead.</p>
            </article>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-semibold">
            <Link href="/contact" className="px-6 py-3 rounded-lg bg-[#F5C518] text-black">
              Start a Client Partnership
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
