import type { Issue, IssueCode } from '@zakath-online/engine';

/** Plain-language explanations of engine issue codes, for display. */
const MESSAGES: Partial<Record<IssueCode, string>> = {
  METHODOLOGY_NOT_SELECTED:
    'No reviewed calculation methodology is available yet, so a Zakat amount cannot be calculated.',
  METHODOLOGY_NOT_APPROVED:
    'The selected methodology has not completed scholarly review. Results are for testing only.',
  HAWL_NOT_DECLARED: 'A calculation will need to know whether a full Zakat year (hawl) has passed.',
  CATEGORY_TREATMENT_UNRESOLVED:
    'How one of your asset or liability types is treated is still awaiting scholarly review.',
  NISAB_UNRESOLVED: 'The nisab basis for this methodology is still awaiting scholarly review.',
  METAL_PRICE_MISSING: 'Current gold or silver prices are needed to work out the nisab threshold.',
  EXCHANGE_RATE_MISSING: 'An exchange rate is missing for one of your entries.',
  VALUATION_STALE: 'Some price or exchange-rate data is too old to use.',
};

export function describeIssue(issue: Issue): string {
  return MESSAGES[issue.code] ?? issue.message;
}
