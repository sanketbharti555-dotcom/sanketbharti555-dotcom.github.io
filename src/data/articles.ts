export interface ArticleItem {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  summary: string;
  status: 'published';
}

// Intentionally empty until original articles authored by Sanket Bharti are added.
// No fabricated articles are published under Sanket's name.
export const publishedArticles: ArticleItem[] = [];

export const upcomingTopics = [
  {
    topic: 'Systems Thinking for Non-Tech Operations',
    angle: 'How engineering decomposition prevents spreadsheet chaos in growing teams.',
  },
  {
    topic: 'Designing Two-Way Sheets Sync Without Data Corruption',
    angle: 'Lessons from building validated DB-to-Sheets mirrors with conflict resolution.',
  },
  {
    topic: 'Human-Centred Workflow Adoption',
    angle: 'Why technically superior internal tools fail when daily user friction is ignored.',
  },
  {
    topic: 'Practical SEO Audits for Education Platforms',
    angle: 'Using Search Console telemetry and clean JSON-LD schema instead of guesswork.',
  },
];
