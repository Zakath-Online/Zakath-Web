import { describe, expect, it } from 'vitest';
import { contentSecurityPolicy, securityHeaders } from '@/config/security-headers';

const header = (isDev: boolean, key: string) =>
  securityHeaders(isDev).find((h) => h.key === key)?.value;

describe('security headers', () => {
  it('restricts production resources to the same origin and the analytics tools', () => {
    const csp = contentSecurityPolicy(false);
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain(
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://analytics.ahrefs.com;",
    );
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain('upgrade-insecure-requests');
    expect(csp).not.toContain('unsafe-eval');
  });

  it('allows eval and WebSockets only in development', () => {
    const csp = contentSecurityPolicy(true);
    expect(csp).toContain("'unsafe-eval'");
    expect(csp).toContain('ws:');
    expect(csp).not.toContain('upgrade-insecure-requests');
  });

  it('sends HSTS in production only', () => {
    expect(header(false, 'Strict-Transport-Security')).toMatch(/max-age=\d+/);
    expect(header(true, 'Strict-Transport-Security')).toBeUndefined();
  });

  it('keeps the baseline hardening headers', () => {
    expect(header(false, 'X-Content-Type-Options')).toBe('nosniff');
    expect(header(false, 'X-Frame-Options')).toBe('DENY');
    expect(header(false, 'Cross-Origin-Opener-Policy')).toBe('same-origin');
  });
});
