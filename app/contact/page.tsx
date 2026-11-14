import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Kavya Agrawal | Hire Principal Full Stack & SaaS Architect',
  description:
    'Get in touch with Kavya Agrawal for B2B SaaS architecture, high-performance web applications, Flutter mobile apps, or enterprise consulting. Based in Kanpur, India — available worldwide.',
  alternates: {
    canonical: 'https://kavyagrawal.dev/contact',
  },
  openGraph: {
    title: 'Contact Kavya Agrawal | Hire Principal Full Stack & SaaS Architect',
    description:
      'Consult Kavya Agrawal for full-stack engineering, B2B SaaS architecture, Flutter mobile apps, or AI integrations.',
    url: 'https://kavyagrawal.dev/contact',
    images: ['https://kavyagrawal.dev/og-image.jpg'],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#F5F5F7]">
      <header className="border-b border-white/10 backdrop-blur-md bg-[#0B0C10]/80 sticky top-0 z-20">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between" aria-label="Main Navigation">
          <Link href="/" className="font-bold text-xl tracking-tight text-[#F5C518]">Kavya Agrawal</Link>
          <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition">About</Link></li>
            <li><Link href="/projects" className="hover:text-white transition">Projects</Link></li>
            <li><Link href="/contact" className="text-white font-semibold">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <section aria-label="Contact Header" className="mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#F5C518] mb-3">Consultation &amp; Hiring</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Let's <span className="text-[#F5C518]">Talk</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-base leading-relaxed">
            Have a B2B SaaS platform to architect, a high-throughput React web application to build, or an AI Chrome extension to launch? Reach out directly.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section aria-label="Direct Communication Channels" className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <h2 className="text-2xl font-bold text-white">Direct Communication Channels</h2>
            <div className="space-y-4 text-sm text-gray-300">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Email</p>
                <a href="mailto:kavyagrawalrss@gmail.com" className="text-[#F5C518] font-mono hover:underline">
                  kavyagrawalrss@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Location</p>
                <p className="text-white">Civil Lines, Kanpur, Uttar Pradesh 208001, India</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Operating Hours</p>
                <p className="text-white">Monday – Saturday: 09:00 – 20:00 IST (Available for global async communication)</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs font-semibold">
              <a href="https://github.com/kavy4rss" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/kavy-agrawal-471739367/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">LinkedIn ↗</a>
              <a href="https://x.com/kavyagrawal" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">X / Twitter ↗</a>
            </div>
          </section>

          <section aria-label="Consultation Form" className="p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-4">Project Inquiry</h2>
            <p className="text-sm text-gray-400 mb-6">
              For client inquiries, SaaS consulting, or full-time developer hiring, send a direct email with your project scope and timeline to <strong className="text-white">kavyagrawalrss@gmail.com</strong>.
            </p>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-gray-400">
              ⚡ Typical response time is under 12 hours.
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
