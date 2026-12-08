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

describe('CalculatorForm focus management', () => {
  it('moves focus to the new row when an entry is added', () => {
    render(<CalculatorForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Add Cash and savings entry' }));
    expect(document.activeElement).toBe(
      screen.getByLabelText('Cash and savings 1: description (optional)'),
    );
  });

  it('returns focus to the Add button when an entry is removed', () => {
    render(<CalculatorForm />);
    const add = screen.getByRole('button', { name: 'Add Cash and savings entry' });
    fireEvent.click(add);
    fireEvent.click(screen.getByRole('button', { name: 'Remove Cash and savings entry 1' }));
    expect(document.activeElement).toBe(add);
  });

  it('announces added and removed entries to screen readers', () => {
    render(<CalculatorForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Add Cash and savings entry' }));
    expect(screen.getByText('Cash and savings entry 1 added.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Remove Cash and savings entry 1' }));
    expect(screen.getByText('Cash and savings entry 1 removed.')).toBeTruthy();
  });
});
