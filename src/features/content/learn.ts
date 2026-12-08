export interface LearnTopic {
  slug: string;
  title: string;
  summary: string;
  status: 'in_preparation' | 'planned';
}

/**
 * Planned educational articles. Summaries describe what each article will cover; they do
 * not state rulings. Articles are published only after the content review process.
 */
export const LEARN_TOPICS: readonly LearnTopic[] = [
  {
    slug: 'what-is-zakat',
    title: 'What is Zakat?',
    summary:
      'An introduction to Zakat as one of the pillars of Islam: its purpose, who it applies to and who may receive it.',
    status: 'in_preparation',
  },
  {
    slug: 'nisab',
    title: 'Understanding nisab',
    summary:
      'What the nisab threshold is, why it is linked to gold and silver, and where scholars differ.',
    status: 'in_preparation',
  },
  {
    slug: 'hawl',
    title: 'The Zakat year (hawl)',
    summary: 'How the Zakat year is understood, and the questions it raises in practice.',
    status: 'planned',
  },
  {
    slug: 'assets',
    title: 'Which assets are considered?',
    summary:
      'An overview of the asset types people commonly ask about, with the range of scholarly views on each.',
    status: 'planned',
  },
  {
    slug: 'debts',
    title: 'Debts and deductions',
    summary: 'How different scholarly approaches consider what you owe.',
    status: 'planned',
  },
  {
    slug: 'sri-lanka',
    title: 'Zakat in Sri Lanka',
    summary:
      'Practical context for people in Sri Lanka, including working with local prices and institutions.',
    status: 'planned',
  },
];
