import { REGISTERED_METHODOLOGIES } from '@zakath-online/engine';

/** Live view of the methodologies shipped in the installed engine version. */
export function methodologyOverview() {
  return {
    total: REGISTERED_METHODOLOGIES.length,
    approved: REGISTERED_METHODOLOGIES.filter((m) => m.status === 'approved').length,
  };
}

/** Questions the engine deliberately leaves unresolved until reviewed specifications exist. */
export const OPEN_QUESTIONS = [
  'Whether nisab is measured against gold, silver or the lower of the two, and the reference weights and purity.',
  'How the Zakat year (hawl) is counted, and what happens if wealth falls below nisab during the year.',
  'How business inventory is valued.',
  'How doubtful or long-term money owed to you is treated.',
  'How shares and funds are treated, for example trading compared with long-term holdings.',
  'How cryptocurrency and other digital assets are treated.',
  'Which debts may be deducted, and how much.',
] as const;
