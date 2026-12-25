import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';
import React from 'react';
import {
  Document,
  Page,
  Text,
  View,
  Link,
  Font,
  StyleSheet,
  renderToFile,
} from '@react-pdf/renderer';
import { calculateAgeInKolkata } from './lib/age.mjs';

// Disable automatic mid-word / mid-URL hyphenation for clean ATS readability
Font.registerHyphenationCallback((word) => [word]);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const GENERATED_DIR = path.join(ROOT_DIR, 'src', 'generated');
const PUBLIC_PROFILE_PATH = path.join(GENERATED_DIR, 'publicProfile.json');
const OUTPUT_PDF_PATH = path.join(ROOT_DIR, 'public', 'resume.pdf');

function loadPortfolio() {
  const absPath = path.join(ROOT_DIR, 'src', 'data', 'portfolio.ts');
  const res = buildSync({
    entryPoints: [absPath],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  const code = res.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  return import(dataUrl);
}

const { portfolio } = await loadPortfolio();

// Compute age strictly on server/build time in Asia/Kolkata.
// NEVER commit, print, log, or send BIRTH_DATE to the browser.
const computedAge = portfolio.showAge
  ? calculateAgeInKolkata(process.env.BIRTH_DATE)
  : null;

fs.mkdirSync(GENERATED_DIR, { recursive: true });
fs.writeFileSync(
  PUBLIC_PROFILE_PATH,
  `${JSON.stringify({ age: computedAge }, null, 2)}\n`,
  'utf-8'
);

// Single accent color matching portfolio brand, print-safe contrast on white A4
const ACCENT = '#9A7200';
const INK = '#111111';
const MUTED = '#444444';
const RULE = '#D8D8D8';

const styles = StyleSheet.create({
  page: {
    size: 'A4',
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    lineHeight: 1.38,
    color: INK,
    paddingTop: 34,
    paddingBottom: 32,
    paddingHorizontal: 38,
    backgroundColor: '#FFFFFF',
  },
  header: {
    marginBottom: 12,
    paddingBottom: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: ACCENT,
  },
  name: {
    fontSize: 22,
    fontFamily: 'Helvetica-Bold',
    color: INK,
    letterSpacing: -0.3,
    marginBottom: 3,
  },
  headline: {
    fontSize: 10.5,
    fontFamily: 'Helvetica-Bold',
    color: ACCENT,
    marginBottom: 6,
  },
  contactRow: {
    fontSize: 9.5,
    color: MUTED,
    lineHeight: 1.45,
  },
  link: {
    color: INK,
    textDecoration: 'none',
  },
  accentLink: {
    color: ACCENT,
    textDecoration: 'none',
    fontFamily: 'Helvetica-Bold',
  },
  section: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: ACCENT,
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    paddingBottom: 2.5,
    borderBottomWidth: 0.75,
    borderBottomColor: RULE,
    marginBottom: 5,
  },
  summaryLine: {
    fontSize: 9.5,
    color: INK,
    marginBottom: 1.5,
  },
  skillRow: {
    fontSize: 9.5,
    marginBottom: 2.5,
    lineHeight: 1.35,
  },
  skillLabel: {
    fontFamily: 'Helvetica-Bold',
    color: INK,
  },
  projectItem: {
    marginBottom: 6,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 1,
  },
  projectTitleLine: {
    fontSize: 9.8,
    fontFamily: 'Helvetica-Bold',
    color: INK,
  },
  projectStatus: {
    fontSize: 9.5,
    color: MUTED,
    fontFamily: 'Helvetica-Bold',
  },
  projectBody: {
    fontSize: 9.5,
    color: INK,
    lineHeight: 1.32,
  },
  projectMeta: {
    fontSize: 9.5,
    color: MUTED,
    lineHeight: 1.3,
  },
  eduItem: {
    marginBottom: 4,
  },
  eduRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  eduSchool: {
    fontSize: 9.8,
    fontFamily: 'Helvetica-Bold',
    color: INK,
  },
  eduPeriod: {
    fontSize: 9.5,
    color: MUTED,
  },
  eduDetail: {
    fontSize: 9.5,
    color: MUTED,
  },
});

const h = React.createElement;

function formatStatusLabel(project) {
  if (project.status === 'Client Concept') return 'Concept';
  if (project.statusNote) return `${project.status} (${project.statusNote})`;
  return project.status;
}

const resumeProjects = portfolio.projects
  .filter((p) => p.showOnResume)
  // Ensure Live Demos always appear first while preserving data order inside each group
  .sort((a, b) => {
    const rank = (s) => (s === 'Live Demo' ? 0 : s === 'Prototype' ? 1 : s === 'In Progress' ? 2 : 3);
    return rank(a.status) - rank(b.status);
  });

const { profile } = portfolio;
const displayPortfolio = profile.portfolioUrl.replace(/^https?:\/\//, '');
const displayGithub = profile.links.github.replace(/^https?:\/\//, '');
const displayLinkedin = profile.links.linkedin.replace(/^https?:\/\//, '').replace(/\/$/, '');

const skillEntries = Object.entries(portfolio.skills);

const ResumeDoc = h(
  Document,
  {
    title: `${profile.name} — Resume`,
    author: profile.name,
    subject: `${profile.headline} — ${profile.city}`,
    keywords: 'Resume, Software Developer, Website Developer, React, Next.js, TypeScript, Flutter',
  },
  h(
    Page,
    { size: 'A4', style: styles.page },
    // 1. Header
    h(
      View,
      { style: styles.header },
      h(Text, { style: styles.name }, profile.name),
      h(
        Text,
        { style: styles.headline },
        computedAge !== null
          ? `${profile.headline}  |  Age: ${computedAge}`
          : profile.headline
      ),
      h(
        Text,
        { style: styles.contactRow },
        `${profile.city}, ${profile.region}, ${profile.countryName}  |  `,
        h(Link, { src: `mailto:${profile.email}`, style: styles.link }, profile.email),
        '  |  ',
        h(Link, { src: profile.phoneHref, style: styles.link }, profile.phone)
      ),
      h(
        Text,
        { style: styles.contactRow },
        h(Link, { src: profile.portfolioUrl, style: styles.accentLink }, displayPortfolio),
        '  |  ',
        h(Link, { src: profile.links.github, style: styles.link }, displayGithub),
        '  |  ',
        h(Link, { src: profile.links.linkedin, style: styles.link }, displayLinkedin)
      )
    ),

    // 2. Summary (3 factual lines)
    h(
      View,
      { style: styles.section },
      h(Text, { style: styles.sectionTitle }, 'Summary'),
      ...portfolio.summary.slice(0, 3).map((line, i) =>
        h(Text, { key: `sum-${i}`, style: styles.summaryLine }, line)
      )
    ),

    // 3. Skills (Frontend, Mobile, Backend, Database, Tools)
    h(
      View,
      { style: styles.section },
      h(Text, { style: styles.sectionTitle }, 'Skills'),
      ...skillEntries.map(([group, items]) =>
        h(
          Text,
          { key: group, style: styles.skillRow },
          h(Text, { style: styles.skillLabel }, `${group}: `),
          items.join(', ')
        )
      )
    ),

    // 4. Projects (Live Demos first with 2 short lines; prototypes/concepts 1 line each)
    h(
      View,
      { style: styles.section },
      h(Text, { style: styles.sectionTitle }, 'Projects'),
      ...resumeProjects.map((project) => {
        const isLiveDemo = project.status === 'Live Demo';
        const lines = isLiveDemo
          ? project.resumeLines.slice(0, 2)
          : project.resumeLines.slice(0, 1);
        const displayUrl = project.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
        return h(
          View,
          { key: project.slug, style: styles.projectItem, wrap: false },
          h(
            View,
            { style: styles.projectHeader },
            h(
              Text,
              { style: styles.projectTitleLine },
              h(Link, { src: project.url, style: styles.link }, project.title),
              h(Text, { style: { fontFamily: 'Helvetica', color: MUTED } }, ` — ${project.category}`)
            ),
            h(Text, { style: styles.projectStatus }, formatStatusLabel(project))
          ),
          ...lines.map((line, idx) =>
            h(Text, { key: `${project.slug}-l${idx}`, style: styles.projectBody }, line)
          ),
          h(
            Text,
            { style: styles.projectMeta },
            `Stack: ${project.tech.join(', ')}`
          ),
          h(
            Text,
            { style: styles.projectMeta },
            'Link: ',
            h(Link, { src: project.url, style: styles.accentLink }, displayUrl)
          )
        );
      })
    ),

    // 5. Services (1 line)
    h(
      View,
      { style: styles.section, wrap: false },
      h(Text, { style: styles.sectionTitle }, 'Services'),
      h(Text, { style: styles.projectBody }, portfolio.servicesLine)
    ),

    // 6. Education
    h(
      View,
      { style: styles.section, wrap: false },
      h(Text, { style: styles.sectionTitle }, 'Education'),
      ...portfolio.education.map((edu) =>
        h(
          View,
          { key: `edu-${edu.id}`, style: styles.eduItem },
          h(
            View,
            { style: styles.eduRow },
            h(Text, { style: styles.eduSchool }, edu.institution),
            h(Text, { style: styles.eduPeriod }, edu.period)
          ),
          h(
            Text,
            { style: styles.eduDetail },
            edu.highlights.length > 0
              ? `${edu.degree} — ${edu.highlights.join(', ')} (${edu.location})`
              : `${edu.degree} (${edu.location})`
          )
        )
      )
    )
  )
);

fs.mkdirSync(path.dirname(OUTPUT_PDF_PATH), { recursive: true });
await renderToFile(ResumeDoc, OUTPUT_PDF_PATH);

const stat = fs.statSync(OUTPUT_PDF_PATH);
console.log(
  `Generated public/resume.pdf (${(stat.size / 1024).toFixed(1)} KB, ${resumeProjects.length} projects, ageIncluded=${computedAge !== null})`
);
