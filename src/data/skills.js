import { portfolio } from './portfolio';

// Derived directly from src/data/portfolio.ts (single source of truth)
export const skills = Object.entries(portfolio.skills).flatMap(([category, items]) =>
  items.map((name) => ({ name, category }))
);

const allNames = skills.map((s) => s.name);
const mid = Math.ceil(allNames.length / 2);

export const skillsMarqueeRow1 = allNames.slice(0, mid);
export const skillsMarqueeRow2 = allNames.slice(mid);
