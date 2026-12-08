import { describe, expect, it } from 'vitest';
import type { Issue } from '@zakath-online/engine';
import { describeIssue } from '@/features/calculator/issue-messages';

const issue = (code: Issue['code'], message = 'developer detail'): Issue => ({
  code,
  severity: 'error',
  message,
});

describe('describeIssue', () => {
  it('replaces developer messages with plain language', () => {
    const text = describeIssue(issue('SECURITY_PRICE_MISSING', 'A price for X:Y is required.'));
    expect(text).toBe('A current price is missing for one of your shares or funds.');
  });

  it('never surfaces the engine message for invalid input', () => {
    const text = describeIssue(issue('INVALID_INPUT', 'assets.0.value.amount: bad'));
    expect(text).not.toContain('assets.0');
  });
});
