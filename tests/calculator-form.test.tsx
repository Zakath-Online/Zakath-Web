import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CalculatorForm } from '@/components/calculator/CalculatorForm';

vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

afterEach(cleanup);

describe('CalculatorForm', () => {
  it('shows an error summary when submitted empty', async () => {
    render(<CalculatorForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Review my entries' }));
    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain('Choose the date');
    expect(alert.textContent).toContain('Add at least one asset');
  });

  it('reviews entries and explains that no amount can be calculated yet', async () => {
    render(<CalculatorForm />);
    fireEvent.change(screen.getByLabelText('Assessment date'), { target: { value: '2026-03-01' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add Cash and savings entry' }));
    fireEvent.change(screen.getByLabelText('Cash and savings 1: amount in LKR'), {
      target: { value: '250,000' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Review my entries' }));

    expect(await screen.findByRole('heading', { name: 'Your entries are recorded' })).toBeTruthy();
    expect(screen.getByText(/cannot be calculated yet/)).toBeTruthy();
    expect(screen.getByText('Total assets entered').nextSibling?.textContent).toMatch(
      /250,000\.00/,
    );
  });
});
