/** Content of the About page. */

export const STACK = [
  'React',
  'TypeScript',
  'Node.js & Express',
  'Tailwind CSS',
  'WordPress & Shopify',
  'MySQL & MongoDB',
  'PostgreSQL & Drizzle',
  'Docker',
  'Next.js',
  'Turborepo',
  'Google Cloud',
  'Stripe',
  'Git',
  'Figma',
  'UI/UX',
  'Adobe Creative Suite',
  'SEO',
];

export type TimelineItem = {
  title: string;
  period: string;
  description?: string;
  link?: { href: string; label: string };
};

export const EXPERIENCE: TimelineItem[] = [
  {
    title: 'Freelance · Web Developer',
    period: 'Nov 2026 – Present',
    description:
      'My own firm, building sites for small businesses. Ongoing developer for SLVK (Solvik Sportsclub) in Next.js, now adding booking, payments and credits.',
  },
  {
    title: 'Barrion · Fullstack Developer Intern',
    period: 'Aug – Oct 2026 · Returning Dec 2026 – May 2027',
    description:
      'Fullstack work on an AI-driven security scanning platform. Built an open API, an MCP server, credit wallets customers can split by use (one for the API, one for MCP), an admin panel and a new UI/UX across the product, all in daily use. TypeScript monorepo (Turborepo), Next.js, Express and Hono, PostgreSQL with Drizzle, Google Cloud. AI-assisted development with Claude.',
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    title: 'IT-Högskolan · Fullstack Developer (JavaScript)',
    period: '2025 – 2027 · Ongoing',
  },
  {
    title: 'Högskolan Väst · Webmaster',
    period: '2023 – 2025',
    description:
      'Frontend, backend, databases, UX and web servers. Thesis on AI-related security and career impact.',
    link: {
      label: 'Read abstract',
      href: 'https://www.diva-portal.org/smash/record.jsf?dswid=3297&pid=diva2%3A1994529&c=1&searchType=SIMPLE&language=en&query=ai-relaterad+os%C3%A4kerhet+och+yrkesval&af=%5B%5D&aq=%5B%5B%5D%5D&aq2=%5B%5B%5D%5D&aqe=%5B%5D&noOfRows=50&sortOrder=author_sort_asc&sortOrder2=title_sort_asc&onlyFullText=false&sf=all',
    },
  },
];
