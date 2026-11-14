import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Kavya Agrawal',
  description: 'Privacy Policy for Kavya Agrawal portfolio website and software consulting services.',
  alternates: {
    canonical: 'https://kavyagrawal.dev/privacy-policy',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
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
          <h1 className="text-4xl font-bold tracking-tight mb-2">Privacy Policy</h1>
          <p className="text-xs text-gray-500 mb-8">Last updated: November 2026</p>

          <section className="space-y-4 text-sm text-gray-300 leading-relaxed">
            <h2 className="text-xl font-bold text-white mt-8 mb-3">1. Overview</h2>
            <p>Welcome to kavyagrawal.dev, operated by Kavya Agrawal. This Privacy Policy outlines how information is gathered, utilized, and safeguarded when interacting with this website or contacting Kavya Agrawal for software engineering services.</p>

            <h2 className="text-xl font-bold text-white mt-8 mb-3">2. Information Collection</h2>
            <p>When you contact Kavya Agrawal via email or the website consultation form, we collect your name, email address, and project specifications. No sensitive financial information or unnecessary telemetry is retained.</p>

            <h2 className="text-xl font-bold text-white mt-8 mb-3">3. AI Extensions &amp; Local Processing</h2>
            <p>Applications like Signal Scout process content locally on your device via Chrome built-in Gemini Nano. Telemetry and social browsing data are not transmitted to or stored on external servers.</p>

            <h2 className="text-xl font-bold text-white mt-8 mb-3">4. Contact Information</h2>
            <p>For privacy inquiries, contact Kavya Agrawal at kavyagrawalrss@gmail.com.</p>
          </section>
        </article>
      </main>
    </div>
  );
}
