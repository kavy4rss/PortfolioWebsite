import type { BlogPost } from '../blogTypes';

const DATE = '2026-12-28';
const OG = '/og/service-saas.jpg';

export const aiBlogPosts: BlogPost[] = [
  {
    slug: 'ai-chatbot-website-lead-generation',
    title: 'AI Chatbot for Websites: Lead Gen Setup & Cost',
    shortTitle: 'AI Chatbot Lead Gen Cost',
    metaTitle: 'AI Chatbot for Websites: Setup & Cost (India 2026)',
    metaDescription:
      'Estimate realistic INR setup costs and recurring API usage for a knowledge-grounded AI website chatbot that qualifies leads and hands off to WhatsApp.',
    excerpt:
      'Skip annoying canned popups. Here is what a grounded AI assistant actually costs to build, run safely, and connect to WhatsApp or CRM.',
    category: 'AI',
    pillar: 'AI',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['ai chatbot development for website india', 'AI Agents', 'Lead Gen'],
    directAnswer: {
      summary:
        'A focused RAG-grounded website AI chatbot in India typically costs ₹20,000–₹55,000 one-time to integrate with your FAQs, services, and WhatsApp/CRM handoff, plus modest pay-as-you-go LLM API usage (~₹300–₹3,000+/month for typical SMB traffic). Always add guardrails so it never invents prices or commitments.',
      facts: [
        { label: 'Typical Build', value: '₹20,000 – ₹55,000' },
        { label: 'Monthly API Usage', value: '~₹300 – ₹3,000+ (low-mid)' },
        { label: 'Best Grounding', value: 'Approved docs + FAQ RAG' },
        { label: 'Must-Have', value: 'Human / WhatsApp handoff' },
      ],
    },
    widget: {
      type: 'estimator',
      title: 'Illustrative AI Chatbot Setup Estimator (INR)',
      subtitle: 'Adjust expected monthly chats and toggle integrations.',
      mode: 'cost',
      sliderLabel: 'Estimated Monthly Conversations',
      min: 200,
      max: 5000,
      step: 200,
      defaultValue: 800,
      unitSuffix: ' chats',
      baseLow: 18000,
      baseHigh: 30000,
      perUnitLow: 2,
      perUnitHigh: 4,
      resultLabel: 'Illustrative Setup Range (One-Time)',
      note: 'Covers custom UI widget, prompt guardrails & doc indexing. Ongoing LLM token fees billed directly to your API key.',
      addons: [
        { id: 'wa', label: 'WhatsApp / CRM Lead Handoff', priceDelta: 8000 },
        { id: 'hi', label: 'Hindi + English Support', priceDelta: 6000 },
        { id: 'rag', label: 'PDF / Catalog Knowledge Sync', priceDelta: 10000 },
      ],
      ctaLabel: 'Discuss an AI Assistant',
      ctaHref: '/saas-software-kanpur',
    },
    sections: [
      {
        heading: 'Three Guardrails Every Business Chatbot Needs',
        paragraphs: [
          'Unconstrained chatbots hallucinate discounts and legal promises. Restrict answers strictly to approved docs, include rate limiting against bot abuse, and offer one-tap WhatsApp/human escalation whenever confidence is low.',
        ],
      },
      {
        heading: 'When a Simple WhatsApp Form Beats AI',
        paragraphs: [
          'If you sell one service at low inquiry volume, a 3-field lead form + quick FAQ converts reliably with zero API maintenance. Add AI chat once repeat questions overwhelm your team.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can an AI chatbot run directly on my existing React or WordPress site?',
        answer:
          'Yes. It mounts cleanly as a lightweight async script/widget with server-side API calls so your keys stay hidden and page speed stays protected.',
      },
      {
        question: 'Does the chatbot remember wrong answers or leak other users’ chats?',
        answer:
          'Proper stateless or session-isolated backends ensure User A never sees User B’s conversation, and approved source retrieval keeps answers grounded.',
      },
    ],
    relatedSlugs: ['rag-vs-fine-tuning-guide', 'ai-business-automation-ideas-smes'],
    proofLinks: [
      { label: 'Karma Navigator AI Concept', href: '/projects/karma-navigator' },
      { label: 'Signal Scout On-Device AI', href: '/projects/signal-scout' },
    ],
    ctaLabel: 'Build a Grounded AI Assistant',
    ctaHref: '/saas-software-kanpur',
  },
  {
    slug: 'rag-vs-fine-tuning-guide',
    title: 'RAG vs Fine-Tuning: Which AI Approach Fits You?',
    shortTitle: 'RAG vs Fine-Tuning',
    metaTitle: 'RAG vs Fine-Tuning: Which AI Approach Fits You?',
    metaDescription:
      'Compare Retrieval-Augmented Generation (RAG) and LLM fine-tuning on accuracy, fresh data updates, cost, and privacy with our interactive switcher.',
    excerpt:
      'Most teams jump to fine-tuning when simple RAG solves the problem faster, cheaper, and with citations. Compare both clearly.',
    category: 'AI',
    pillar: 'AI',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['rag vs fine tuning comparison', 'RAG', 'LLM', 'Qdrant'],
    directAnswer: {
      summary:
        'Use RAG (Retrieval-Augmented Generation) whenever your AI needs up-to-date facts, internal PDFs, prices, or verifiable citations. Use fine-tuning only when you need to teach a narrow output style, strict formatting, or domain-specific behavior after prompt engineering and RAG hit their limit.',
      facts: [
        { label: 'Fresh Docs / Prices', value: 'RAG (vector/hybrid search)' },
        { label: 'Style / Strict Format', value: 'Fine-tuning' },
        { label: 'Setup Cost', value: 'RAG is far cheaper' },
        { label: 'Citations', value: 'RAG returns exact sources' },
      ],
    },
    widget: {
      type: 'comparison',
      title: 'Compare RAG vs Fine-Tuning vs Prompting',
      subtitle: 'Pick your main objective to see the right approach.',
      priorities: [
        {
          id: 'facts',
          label: 'Up-to-Date Facts & Docs',
          winnerId: 'rag',
          reason:
            'Swap a PDF or database row and answers update immediately—with zero expensive retraining.',
        },
        {
          id: 'tone',
          label: 'Consistent Niche Format',
          winnerId: 'ft',
          reason:
            'Fine-tuning excels at rigid JSON structures, specialized classification, or consistent brand tone at high volume.',
        },
        {
          id: 'speed',
          label: 'Fastest MVP Validation',
          winnerId: 'prompt',
          reason:
            'Clean system prompts + structured outputs validate ideas in hours before adding vector infra.',
        },
      ],
      options: [
        {
          id: 'prompt',
          label: 'Prompt Engineering',
          tagline: 'Start here first',
          bestFor: 'Small static context & rapid prototypes',
          costRange: 'Lowest (API only)',
          speed: 'Hours to ship',
          pros: ['Zero extra infra', 'Easy to iterate', 'Works with long-context models'],
          cons: ['Token cost climbs with big docs', 'Harder to enforce across huge catalogs'],
        },
        {
          id: 'rag',
          label: 'RAG (Retrieval)',
          tagline: 'Grounding + source citations',
          bestFor: 'Company SOPs, manuals, pricing, support bots',
          costRange: 'Moderate (vector DB + API)',
          speed: '1 – 3 weeks',
          pros: ['Live updates in seconds', 'Reduces hallucinations', 'Permission-aware filtering'],
          cons: ['Chunking & retrieval tuning required', 'Bad docs = bad answers'],
        },
        {
          id: 'ft',
          label: 'Fine-Tuning',
          tagline: 'Behavioral specialization',
          bestFor: 'High-volume niche classifiers & style',
          costRange: 'Highest (dataset + GPU runs)',
          speed: 'Weeks + eval suite',
          pros: ['Shorter prompts at scale', 'Consistent output style'],
          cons: ['Poor for changing facts', 'Needs curated training examples'],
        },
      ],
    },
    sections: [
      {
        heading: 'The Golden Progression: Prompt → RAG → Fine-Tune',
        paragraphs: [
          'Always measure baseline accuracy with structured prompts first, add hybrid keyword + vector RAG (e.g., pgvector or Qdrant) for factual retrieval, and only fine-tune when evals prove prompt + RAG cannot hit target reliability.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can RAG respect user permissions and tenant isolation?',
        answer:
          'Yes. Filter vector/hybrid queries strictly by `tenant_id` and role metadata before sending chunks to the LLM.',
      },
      {
        question: 'Do I always need a separate vector database like Qdrant?',
        answer:
          'Not for small-to-medium apps—PostgreSQL with `pgvector` keeps transactional data and embeddings in one database cleanly.',
      },
    ],
    relatedSlugs: ['ai-chatbot-website-lead-generation', 'mcp-model-context-protocol-explained'],
    proofLinks: [
      { label: 'VectorCyb Vector Search Prototype', href: '/work/vectorcyb' },
      { label: 'Custom Software & B2B SaaS Hub', href: '/saas-software-kanpur' },
    ],
    ctaLabel: 'Explore AI & RAG Engineering',
    ctaHref: '/saas-software-kanpur',
  },
  {
    slug: 'mcp-model-context-protocol-explained',
    title: 'Model Context Protocol (MCP) Explained Simply',
    shortTitle: 'MCP Explained Simply',
    metaTitle: 'Model Context Protocol (MCP) Explained Simply',
    metaDescription:
      'Understand MCP in plain English—why AI agents use it like USB-C for tools & data—plus copyable starter mcp.json configs with safe least-privilege tips.',
    excerpt:
      'Think of MCP as a standard USB-C port connecting AI assistants safely to your databases, files, docs, and APIs.',
    category: 'AI',
    pillar: 'AI',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['what is model context protocol mcp', 'MCP', 'AI Agents'],
    directAnswer: {
      summary:
        'Model Context Protocol (MCP) is an open standard that lets AI apps and coding agents connect to external tools, databases, and resources through one consistent client-server interface—replacing brittle custom per-model plugin integrations.',
      facts: [
        { label: 'Analogy', value: 'USB-C for AI tools' },
        { label: 'Core Primitives', value: 'Tools, Resources, Prompts' },
        { label: 'Transports', value: 'stdio (local) & HTTP/SSE' },
        { label: 'Security Rule', value: 'Least privilege + no leaked keys' },
      ],
    },
    widget: {
      type: 'template',
      title: 'Sample MCP Configuration Templates',
      subtitle: 'Copy starter JSON structures and substitute your own safe local paths or env vars.',
      tabs: [
        {
          id: 'stdio',
          label: 'Local stdio Server',
          language: 'json',
          content: `{
  "mcpServers": {
    "my-docs-server": {
      "command": "node",
      "args": ["./scripts/mcp-docs-server.mjs"],
      "env": {
        "DOCS_DIR": "./docs",
        "READ_ONLY": "true"
      }
    }
  }
}`,
        },
        {
          id: 'remote',
          label: 'Remote HTTP Endpoint',
          language: 'json',
          content: `{
  "mcpServers": {
    "internal-crm-readonly": {
      "url": "https://api.example.com/mcp",
      "headers": {
        "Authorization": "Bearer \${CRM_MCP_TOKEN}"
      }
    }
  }
}`,
        },
      ],
    },
    sections: [
      {
        heading: 'Why Developers Adopt MCP',
        paragraphs: [
          'Instead of writing separate wrappers for Claude, Cursor, Antigravity, or custom apps, you expose one clean MCP server once—and every compatible client discovers its schemas automatically.',
        ],
      },
      {
        heading: 'Safe Guardrails Before Enabling Any MCP Server',
        paragraphs: [
          'Treat third-party MCP servers like executable dependencies: review source code, scope tokens to read-only wherever possible, keep secrets in environment variables (never hardcoded), and require confirmation before destructive writes.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does MCP replace REST APIs?',
        answer:
          'No. MCP typically wraps your existing REST/GraphQL APIs or database queries in an agent-friendly discovery and tool-calling layer.',
      },
      {
        question: 'Can small teams build a custom MCP server?',
        answer:
          'Yes. Lightweight TypeScript or Python MCP SDKs let you expose safe internal read-only lookup tools in under a day.',
      },
    ],
    relatedSlugs: ['ai-coding-workflow-security-checklist', 'rag-vs-fine-tuning-guide'],
    proofLinks: [
      { label: 'Custom Software & B2B SaaS Hub', href: '/saas-software-kanpur' },
    ],
    ctaLabel: 'Build Custom AI Integrations',
    ctaHref: '/saas-software-kanpur',
  },
  {
    slug: 'ai-coding-workflow-security-checklist',
    title: 'Shipping AI-Generated Code Safely to Production',
    shortTitle: 'AI Code Security Checklist',
    metaTitle: 'Shipping AI-Generated Code Safely (Security Checklist)',
    metaDescription:
      'Audit vibe-coded or AI-assisted apps before launch using this practical checklist covering auth, secrets, dependencies, RLS, rate limits, and validation.',
    excerpt:
      'AI writes working demos fast—and silently ships risky defaults just as fast. Run this 8-point safety gate before going live.',
    category: 'AI',
    pillar: 'AI',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['ai generated code security checklist', 'Vibe Coding', 'AppSec'],
    directAnswer: {
      summary:
        'Before shipping AI-generated code to real users, verify zero exposed API keys in frontend bundles, enable database Row-Level Security (RLS) or server-side AuthZ, validate inputs strictly on the server, check for hallucinated packages, add rate limits, and test error/edge paths manually.',
      facts: [
        { label: 'Top AI Bug', value: 'Client-side only auth/rules' },
        { label: 'Secret Risk', value: 'Keys in VITE_ / NEXT_PUBLIC_' },
        { label: 'Package Risk', value: 'Unverified / spoofed deps' },
        { label: 'Must Run', value: 'Typecheck + build + manual QA' },
      ],
    },
    widget: {
      type: 'checklist',
      title: 'AI-Generated Code Production Safety Gate',
      subtitle: 'Tick every check manually—never rely on the same prompt to self-certify.',
      items: [
        { id: 'v1', label: 'Grep bundle & repo for hardcoded API keys, service role keys, or tokens' },
        { id: 'v2', label: 'Supabase/Postgres RLS or backend tenant checks enforced on every table' },
        { id: 'v3', label: 'No unsafe `dangerouslySetInnerHTML`, `eval()`, or raw SQL interpolation' },
        { id: 'v4', label: 'Every newly added npm/pip package verified real & actively maintained' },
        { id: 'v5', label: 'Payment/webhook handlers verify signatures & ignore client price totals' },
        { id: 'v6', label: 'Rate limits + input size caps added on forms, auth, and AI endpoints' },
        { id: 'v7', label: 'Zero mock data, fake reviews, or placeholder TODOs left on live pages' },
        { id: 'v8', label: 'Tested logged-out, mobile 390px, and wrong-user edge cases' },
      ],
    },
    sections: [
      {
        heading: 'Never Trust Client-Calculated Prices',
        paragraphs: [
          'A classic AI coding mistake passes `totalPrice` straight from the checkout frontend to Razorpay/Stripe. Always look up item prices from your database on the server before creating payment orders.',
        ],
      },
      {
        heading: 'Keep Humans in the Review Loop',
        paragraphs: [
          'AI accelerates scaffolding dramatically, yet architecture boundaries, security assumptions, and real business rules still require deliberate human code review.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is AI-assisted code safe for production SaaS?',
        answer:
          'Yes—when reviewed with proper engineering guardrails (strict types, server-side authorization, clean dependencies, and real QA). Unreviewed "one-shot" output is what breaks in production.',
      },
      {
        question: 'Can you audit an existing AI-built MVP before launch?',
        answer:
          'Yes—security hardening, performance cleanup, and deployment wiring are common sprint engagements for founders moving from prototype to paying customers.',
      },
    ],
    relatedSlugs: ['rest-api-security-checklist', 'ci-cd-deployment-checklist-startups'],
    proofLinks: [
      { label: 'Custom Software & B2B SaaS Hub', href: '/saas-software-kanpur' },
    ],
    ctaLabel: 'Harden Your MVP for Launch',
    ctaHref: '/saas-software-kanpur',
  },
  {
    slug: 'ai-business-automation-ideas-smes',
    title: '10 Practical AI Automation Workflows for SMEs',
    shortTitle: 'AI Automation for SMEs',
    metaTitle: '10 Practical AI Automation Workflows for Indian SMEs',
    metaDescription:
      'Skip AI hype and score where practical automation actually saves hours: invoice extraction, lead triage, FAQ drafting, cataloging, and reporting.',
    excerpt:
      'Focus on boring, high-frequency tasks your team already repeats every day. Score your highest-ROI automation opportunities below.',
    category: 'AI',
    pillar: 'AI',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['ai automation for small business india', 'Automation', 'Workflows'],
    directAnswer: {
      summary:
        'The highest-ROI AI automations for Indian SMEs handle repetitive text and document work—instant lead categorization, invoice/bill data extraction, bilingual WhatsApp FAQ drafting, product description prep, support ticket triage, and weekly owner summaries—always with a human check before irreversible actions.',
      facts: [
        { label: 'Best Starting Point', value: 'High-volume repetitive text' },
        { label: 'Safety Rule', value: 'Human-in-the-loop approvals' },
        { label: 'Rollout Cost', value: '₹15,000 – ₹65,000+' },
        { label: 'Key Metric', value: 'Hours saved per week' },
      ],
    },
    widget: {
      type: 'scorecard',
      title: 'SME AI Automation Opportunity Scorecard',
      subtitle: 'Tick every repetitive workflow currently eating staff time.',
      criteria: [
        { id: 'u1', label: 'Sorting/qualifying daily WhatsApp & form inquiries manually', fixHint: 'Auto-tag intent, urgency, and city into your CRM or Google Sheet.' },
        { id: 'u2', label: 'Re-typing supplier invoices or PDF bills into Excel', fixHint: 'Extract structured line items with human approval before posting.' },
        { id: 'u3', label: 'Answering the exact same 10 pricing/timing questions daily', fixHint: 'Draft grounded replies from an approved FAQ knowledge base.' },
        { id: 'u4', label: 'Writing Hindi/English product captions or catalog specs by hand', fixHint: 'Standardize brand-tone templates to prep clean catalog drafts faster.' },
        { id: 'u5', label: 'Summarizing weekly sales, pending dues, or support themes', fixHint: 'Generate a scheduled Monday summary straight from DB/CSV exports.' },
        { id: 'u6', label: 'Routing customer complaints to the right staff member', fixHint: 'Classify incoming tickets automatically and flag urgent escalations.' },
      ],
      ctaLabel: 'Automate One High-ROI Workflow',
      ctaHref: '/saas-software-kanpur',
    },
    sections: [
      {
        heading: '10 Proven SME Workflows Worth Automating',
        paragraphs: [
          'Start with one painful bottleneck and measure saved hours over 30 days before expanding:',
        ],
        bullets: [
          'Lead triage & instant summary cards sent to sales WhatsApp/Slack.',
          'Purchase-order / invoice OCR extraction with human review.',
          'Grounded bilingual FAQ drafting (Hindi + English).',
          'Catalog SKU normalization and alt-text drafting.',
          'Meeting note → action-item extraction into task boards.',
          'Feedback sentiment grouping for schools, clinics, and D2C.',
          'Automated follow-up draft reminders for stale quotes.',
          'Document/PDF search over internal SOPs and rate sheets.',
          'Weekly owner anomaly digest (low stock, delayed dispatches).',
          'Pre-call research summaries before B2B sales meetings.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should AI send emails or quotes directly without human review?',
        answer:
          'Avoid auto-sending financial quotes or sensitive replies at first. Start with "draft for 1-click approval" so quality stays high and mistakes stay zero.',
      },
      {
        question: 'How fast can a simple automation workflow go live?',
        answer:
          'Single-workflow internal automations usually ship cleanly in 1–3 weeks depending on data sources and integration access.',
      },
    ],
    relatedSlugs: ['ai-chatbot-website-lead-generation', 'erp-automation-for-manufacturing-kanpur'],
    proofLinks: [
      { label: 'Custom Software & B2B SaaS Hub', href: '/saas-software-kanpur' },
    ],
    ctaLabel: 'Plan Your First AI Automation',
    ctaHref: '/saas-software-kanpur',
  },
  {
    slug: 'ai-design-system-prompt-guide',
    title: 'AI Graphic Design & Brand Prompt Templates',
    shortTitle: 'AI Design Prompt Templates',
    metaTitle: 'AI Graphic Design & Brand Prompt Templates (2026)',
    metaDescription:
      'Copy structured, reusable prompt templates for AI product mockups, social media creatives, festival posters, and brand moodboards—with print polish tips.',
    excerpt:
      'Vague prompts create generic plastic AI art. Copy these structured art-direction briefs to get clean, brand-consistent visuals faster.',
    category: 'AI',
    pillar: 'AI',
    readTime: '4 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: '/og/service-design-kanpur.jpg',
    tags: ['ai graphic design prompt templates', 'AI Design', 'Branding'],
    directAnswer: {
      summary:
        'Strong AI graphic design prompts specify five clear elements: subject & product angle, lighting/mood, exact brand color palette, negative space for clean human typography, and target aspect ratio—always keeping final text, logos, and 300 DPI CMYK print setup inside a real design tool rather than inside raw AI pixels.',
      facts: [
        { label: 'Golden Rule', value: 'Never bake final copy in AI' },
        { label: 'Print Prep', value: '300 DPI CMYK + bleed' },
        { label: 'Aspect Ratios', value: '1:1, 4:5, 9:16, 16:9' },
        { label: 'Service Hub', value: 'AI Design Kanpur & UP' },
      ],
    },
    widget: {
      type: 'template',
      title: 'Structured AI Visual Prompt Templates',
      subtitle: 'Swap the bracketed fields to match your brand and aspect ratio.',
      tabs: [
        {
          id: 'product',
          label: 'Product Studio Mockup',
          language: 'text',
          content: `Studio commercial product photo of [PRODUCT, e.g. matte leather wallet], centered on a clean [SURFACE, e.g. warm slate stone pedestal], subtle directional softbox lighting from upper left, minimal background in [BRAND HEX/COLOR], sharp material texture, crisp soft shadow, generous empty space on left third for headline overlay, photorealistic, no text, no watermark, 4:5 aspect ratio.`,
        },
        {
          id: 'social',
          label: 'Festival / Promo Background',
          language: 'text',
          content: `Minimalist festive background inspired by [OCCASION, e.g. Diwali warm brass & marigold accents], refined dark navy and muted gold color harmony, subtle depth-of-field bokeh lights along lower border, completely clean uncluttered center space reserved for Hindi and English typography overlay, modern editorial commercial style, no text, no logos, 1:1 aspect ratio.`,
        },
        {
          id: 'brand',
          label: 'Brand Moodboard Concept',
          language: 'text',
          content: `Editorial brand identity moodboard direction for [BUSINESS TYPE, e.g. modern coaching institute in Kanpur], calm trustworthy aesthetic using [PRIMARY + ACCENT COLORS], crisp geometric grid composition, warm natural daylight photography cues, clean paper and packaging texture references, high contrast, uncluttered, no embedded text.`,
        },
      ],
    },
    sections: [
      {
        heading: 'Why Raw AI Output Fails in Print & Branding',
        paragraphs: [
          'AI generators still produce warped Hindi/English lettering, low-DPI blurs, and inconsistent margins. Use AI for rapid scene/concept exploration, then rebuild exact logos, vector shapes, crisp typography, and 300 DPI CMYK bleeds properly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I use AI-assisted visuals for commercial Kanpur ads and packaging?',
        answer:
          'Yes—when generated on commercial-licensed tools, art-directed cleanly, and finalized with original brand typography and vector assets.',
      },
      {
        question: 'How much do AI-accelerated design packs cost in Kanpur & UP?',
        answer:
          'Quick single posters/mockups start around ₹1,500–₹4,500, full logo & brand kits ₹5,000–₹12,000, and monthly social retainers ₹5,000–₹15,000/month.',
      },
    ],
    relatedSlugs: ['graphic-design-ai-design-cost-kanpur-up', 'high-converting-landing-page-anatomy'],
    proofLinks: [
      { label: 'AI & Graphic Design Kanpur & UP', href: '/graphic-designer-kanpur' },
    ],
    ctaLabel: 'Estimate Your AI Design Package',
    ctaHref: '/graphic-designer-kanpur#design-estimator',
  },
];
