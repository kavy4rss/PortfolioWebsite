import type { BlogWidgetConfig } from '../components/blog/widgets/types';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogDirectAnswer {
  summary: string;
  facts: { label: string; value: string }[];
}

export interface BlogProofLink {
  label: string;
  href: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  pillar?: 'Website' | 'App' | 'Software' | 'AI' | 'SEO & Ranking' | 'SaaS';
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  ogImage: string;
  tags: string[];
  directAnswer?: BlogDirectAnswer;
  widget?: BlogWidgetConfig;
  sections: BlogSection[];
  faqs?: BlogFaq[];
  relatedSlugs?: string[];
  proofLinks?: BlogProofLink[];
  ctaLabel: string;
  ctaHref: string;
}
