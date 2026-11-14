import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';

// Dynamically import 3D Canvas with SSR disabled to prevent Core Web Vitals / TTI penalties
const ThreeDCanvas = dynamic(() => import('../src/three/BackgroundCanvas'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-b from-[#111219] to-[#07080B] animate-pulse opacity-40"
    />
  ),
});

export default function HomePage() {
  return (
    <>
      {/* Heavy 3D canvas safely isolated behind next/dynamic */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <ThreeDCanvas />
      </div>

      <header className="relative z-10 border-b border-white/10 backdrop-blur-md bg-[#0B0C10]/80 sticky top-0">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between" aria-label="Main Navigation">
          <Link
            href="/"
            className="font-bold text-xl tracking-tight bg-gradient-to-r from-[#F5C518] to-white bg-clip-text text-transparent"
          >
            Kavya Agrawal
          </Link>
          <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
            <li><Link href="/about" className="hover:text-white transition">About</Link></li>
            <li><Link href="/projects" className="hover:text-white transition">Projects</Link></li>
            <li><Link href="/clients" className="hover:text-white transition">Clients</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main id="main-content" className="relative z-10 min-h-screen">
        {/* ── HERO SECTION: Single H1 with Answer-First Entity Definition ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 flex flex-col items-start gap-6" aria-label="Hero Overview">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full bg-[#F5C518]/10 text-[#F5C518] border border-[#F5C518]/20">
            Civil Lines, Kanpur &amp; Global SaaS Architecture
          </span>

          <h1 className="font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.1]">
            Kavya Agrawal — <span className="text-[#F5C518]">Principal Full Stack Developer</span> &amp; <span className="text-white">B2B SaaS Architect</span>
          </h1>

          <div className="flex flex-col gap-3 text-lg sm:text-xl text-gray-300 max-w-4xl leading-relaxed">
            <p>
              <strong className="text-white">What it is:</strong> Kavya Agrawal is a principal full-stack software engineer and B2B SaaS architect based in Civil Lines, Kanpur, Uttar Pradesh, India. He builds production-grade React and Next.js web platforms, cross-platform Flutter mobile applications, and distributed cloud backends with Node.js, Python, and PostgreSQL.
            </p>
            <p>
              <strong className="text-white">Who it's for:</strong> Built for venture-backed startup founders, digital marketing agencies, and scaling enterprise engineering teams requiring robust digital infrastructure.
            </p>
            <p>
              <strong className="text-white">Measurable capability:</strong> Delivers sub-second initial load times, 99.9% uptime architectures, sub-15ms vector queries with Qdrant, and zero-latency on-device AI inference with Google Gemini Nano.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl font-semibold bg-[#F5C518] text-[#0B0C10] hover:bg-[#FFE57F] transition duration-200 shadow-lg shadow-[#F5C518]/20"
            >
              Consult Kavya Agrawal
            </Link>
            <Link
              href="/projects"
              className="px-8 py-4 rounded-xl font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition duration-200"
            >
              Explore SaaS Architecture
            </Link>
            <Link
              href="/llms.txt"
              className="px-6 py-4 rounded-xl text-sm font-mono text-gray-400 hover:text-white transition"
            >
              llms.txt (AI Ingestion)
            </Link>
          </div>
        </section>

        {/* ── CORE CAPABILITIES SECTION ── */}
        <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5" aria-label="Core Capabilities">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Custom App Development, SaaS Architecture &amp; Cloud Engineering
          </h2>
          <p className="text-gray-400 max-w-2xl mb-12">
            Delivering performance-scaled digital platforms built with Next.js 14, React 18, Flutter, and cloud-native backend infrastructure.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#F5C518]/50 transition duration-300">
              <h3 className="text-xl font-semibold mb-3 text-white">
                Web Application Development
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Ultra-fast, conversion-focused websites and web apps built for Kanpur enterprises and international brands using Next.js 14 App Router and TypeScript.
              </p>
            </article>

            <article className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#F5C518]/50 transition duration-300">
              <h3 className="text-xl font-semibold mb-3 text-white">
                B2B SaaS Engineering &amp; Vector Intelligence
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Multi-tenant SaaS architecture, subscription engine integration (Stripe, Razorpay), real-time vector search (Qdrant, pgvector), and role-based access security.
              </p>
            </article>

            <article className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#F5C518]/50 transition duration-300">
              <h3 className="text-xl font-semibold mb-3 text-white">
                Cross-Platform Mobile App Engineering
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                High-performance Flutter mobile application development for iOS and Android with offline synchronization and native device integrations.
              </p>
            </article>
          </div>
        </section>

        {/* ── FEATURED PROJECTS SECTION ── */}
        <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5" aria-label="Featured Software Applications">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-12">
            Featured Software Applications &amp; SaaS Products
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#00E5FF]/50 transition duration-300 flex flex-col gap-4">
              <span className="text-xs font-mono text-[#00E5FF] uppercase tracking-wider">SaaS / Cybersecurity / AI</span>
              <h3 className="text-2xl font-bold text-white">
                <Link href="/projects/vectorcyb" className="hover:text-[#00E5FF] transition">VectorCyb</Link>
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                <strong>What it is:</strong> Enterprise AI vector search and automated cybersecurity intelligence SaaS detecting API vulnerabilities and LLM prompt injections with sub-15ms vector query latency over 10M+ embeddings.
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs font-semibold">
                <Link href="/projects/vectorcyb" className="text-[#00E5FF] hover:underline">View Architecture Case Study →</Link>
              </div>
            </article>

            <article className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#F5C518]/50 transition duration-300 flex flex-col gap-4">
              <span className="text-xs font-mono text-[#F5C518] uppercase tracking-wider">SaaS / Business Command Center</span>
              <h3 className="text-2xl font-bold text-white">
                <Link href="/projects/freelancer-crm" className="hover:text-[#F5C518] transition">Freelancer CRM</Link>
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                <strong>What it is:</strong> Intelligent multi-tenant SaaS command center consolidating client management, drag-and-drop Kanban task boards, and automated invoice reminders via EmailJS, accelerating cash collections by 35%.
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs font-semibold">
                <Link href="/projects/freelancer-crm" className="text-[#F5C518] hover:underline">View Architecture Case Study →</Link>
              </div>
            </article>

            <article className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#FFE57F]/50 transition duration-300 flex flex-col gap-4">
              <span className="text-xs font-mono text-[#FFE57F] uppercase tracking-wider">AI / Chrome Extension (Manifest V3)</span>
              <h3 className="text-2xl font-bold text-white">
                <Link href="/projects/signal-scout" className="hover:text-[#FFE57F] transition">Signal Scout</Link>
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                <strong>What it is:</strong> Privacy-first Chrome Extension that evaluates social media credibility in real time on LinkedIn and X feeds using on-device Google Gemini Nano (&lt;80ms latency) without cloud telemetry leaks.
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs font-semibold">
                <Link href="/projects/signal-scout" className="text-[#FFE57F] hover:underline">View Architecture Case Study →</Link>
              </div>
            </article>

            <article className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#F59E0B]/50 transition duration-300 flex flex-col gap-4">
              <span className="text-xs font-mono text-[#F59E0B] uppercase tracking-wider">SaaS / Revenue Operations</span>
              <h3 className="text-2xl font-bold text-white">
                <Link href="/projects/funnelfixpro" className="hover:text-[#F59E0B] transition">Funnel Fix Pro</Link>
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                <strong>What it is:</strong> AI-driven agency showcase platform demonstrating automated lead audits with Zod schema validation and 3D BentoGrid visualizers, driving 28% higher qualification rates.
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs font-semibold">
                <Link href="/projects/funnelfixpro" className="text-[#F59E0B] hover:underline">View Architecture Case Study →</Link>
              </div>
            </article>
          </div>
        </section>

        {/* ── FREQUENTLY ASKED QUESTIONS (GEO READINESS) ── */}
        <section id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5" aria-label="Frequently Asked Questions">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-4 max-w-4xl">
            <details className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <summary className="font-semibold text-lg cursor-pointer text-white">
                Who is Kavya Agrawal?
              </summary>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Kavya Agrawal (also known as Kavy Agrawal) is a principal full-stack software engineer and B2B SaaS architect based in Kanpur, Uttar Pradesh, India. He builds production-grade React and Next.js web platforms, cross-platform mobile apps with Flutter, and distributed cloud backends with Node.js, Python, and PostgreSQL for global clients.
              </p>
            </details>

            <details className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <summary className="font-semibold text-lg cursor-pointer text-white">
                What technologies and frameworks does Kavya Agrawal specialize in?
              </summary>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Kavya specializes in React 18, Next.js 14 (App Router), TypeScript, Node.js, Python (FastAPI), Flutter/Dart, PostgreSQL, MongoDB, Redis, and Qdrant vector database. He possesses specialized expertise in multi-tenant SaaS architecture, payment gateway integrations (Stripe, Razorpay), Chrome Extension Manifest V3 development, and on-device AI engineering with Google Gemini Nano.
              </p>
            </details>

            <details className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <summary className="font-semibold text-lg cursor-pointer text-white">
                What SaaS products and software applications has Kavya Agrawal built?
              </summary>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Kavya has architected and shipped high-performance applications including VectorCyb (enterprise AI vector search and cybersecurity SaaS), Freelancer CRM (intelligent freelance operations command center with Kanban and invoice automation), Signal Scout (privacy-first on-device AI credibility Chrome extension), Funnel Fix Pro (interactive lead-to-cash agency platform), Craft Stock Manager (offline-first FIFO inventory Micro-SaaS), and SafeGuard AI (mobile scam and phishing interceptor built with Flutter).
              </p>
            </details>

            <details className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <summary className="font-semibold text-lg cursor-pointer text-white">
                Is Kavya Agrawal available for freelance projects or contract work?
              </summary>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Yes, Kavya is actively available for freelance software contracts, full-stack B2B SaaS architecture consulting, and full-time remote developer positions worldwide.
              </p>
            </details>
          </div>
        </section>

        {/* ── BIO & LOCATION SECTION ── */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5" aria-label="About Kavya Agrawal">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Empowering the Kanpur Tech Ecosystem &amp; Global Software Standards
              </h2>
              <p className="text-gray-300 leading-relaxed">
                As a principal full-stack software engineer based in Civil Lines, Kanpur, Uttar Pradesh, Kavya Agrawal specializes in bridging the gap between local enterprise growth and silicon-valley grade tech architecture.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <Link href="/about" className="text-[#F5C518] text-sm font-semibold hover:underline">Read Complete Bio &amp; Tech Stack →</Link>
                <Link href="/contact" className="text-white text-sm font-semibold hover:underline">Get In Touch →</Link>
              </div>
            </div>
            <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="/media/Kavy/IMG_9062.JPG"
                alt="Kavya Agrawal — Principal Full Stack Developer and B2B SaaS Architect in Kanpur"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-12 relative z-10 bg-[#07080B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Kavya Agrawal. All rights reserved. Civil Lines, Kanpur, Uttar Pradesh, India.</p>
          <div className="flex items-center gap-6">
            <Link href="/sitemap.xml" className="hover:text-white transition">XML Sitemap</Link>
            <Link href="/llms.txt" className="hover:text-white transition">llms.txt</Link>
            <Link href="/llms-full.txt" className="hover:text-white transition">llms-full.txt</Link>
            <Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition">Terms</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
