// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AnalyticsChoice, AnalyticsConsent } from '@/components/common/AnalyticsConsent';
import * as analytics from '@/lib/analytics';

const route = vi.hoisted(() => ({ path: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => route.path }));

const googleScripts = () => document.querySelectorAll('script[src*="googletagmanager"]').length;

describe('analytics consent', () => {
  beforeEach(() => {
    window.localStorage.clear();
    route.path = '/';
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('counts nothing until the visitor accepts, then counts each page', () => {
    const track = vi.spyOn(analytics, 'trackPageView');
    const { rerender } = render(<AnalyticsConsent />);
    expect(track).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Accept all' }));
    expect(track).toHaveBeenCalledExactlyOnceWith('/');
    expect(screen.queryByRole('button')).toBeNull();

    route.path = '/faq';
    rerender(<AnalyticsConsent />);
    expect(track).toHaveBeenLastCalledWith('/faq');
  });

  it('remembers a refusal and never asks again', () => {
    const track = vi.spyOn(analytics, 'trackPageView');
    render(<AnalyticsConsent />);
    fireEvent.click(screen.getByRole('button', { name: 'Essential only' }));
    cleanup();
    render(<AnalyticsConsent />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(track).not.toHaveBeenCalled();
  });

  it('withdraws consent and deletes the cookies', () => {
    analytics.saveConsent('granted');
    document.cookie = '_ga=1; path=/';
    render(<AnalyticsChoice />);
    fireEvent.click(screen.getByRole('button', { name: 'Essential only' }));
    expect(analytics.readConsent()).toBe('denied');
    expect(document.cookie).not.toContain('_ga');
    expect(screen.getByRole('status').textContent).toBe(
      'You chose essential only, so analytics cookies are off.',
    );
  });

  it('treats blocked storage as a refusal', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(analytics.readConsent()).toBe('denied');
  });

  it('never loads Google away from the live site', () => {
    analytics.trackPageView('/');
    expect(googleScripts()).toBe(0);
  });

  it('never counts visits away from the live site', () => {
    analytics.startVisitCounter();
    expect(document.querySelector('script[src*="ahrefs"]')).toBeNull();
  });

  it('counts a sent form by its name only', () => {
    const gtag = vi.fn();
    vi.stubGlobal('gtag', gtag);
    analytics.trackLead('Contact');
    expect(gtag).toHaveBeenCalledExactlyOnceWith('event', 'generate_lead', {
      form_name: 'Contact',
    });
    vi.unstubAllGlobals();
    expect(() => analytics.trackLead('Contact')).not.toThrow();
  });
});
