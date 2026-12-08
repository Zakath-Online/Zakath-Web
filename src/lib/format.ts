/**
 * Formats a decimal string as currency for display only.
 *
 * Intl.NumberFormat accepts numeric strings directly, so the value is never converted to
 * a JS number and no precision is lost.
 */
export function formatMoney(amount: string, currency: string, locale = 'en-GB'): string {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(
      amount as Intl.StringNumericLiteral,
    );
  } catch {
    return `${currency} ${amount}`;
  }
}
