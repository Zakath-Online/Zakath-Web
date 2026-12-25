'use client';

import { useActionState, useEffect } from 'react';
import Link from 'next/link';
import { TextField } from '@/components/forms/TextField';
import { Button } from '@/components/ui/Button';
import { trackLead } from '@/lib/analytics';
import { joinWaitlist, type WaitlistState } from './actions';

const initial: WaitlistState = { status: 'idle' };

export function WaitlistForm() {
  const [state, action, pending] = useActionState(joinWaitlist, initial);
  useEffect(() => {
    if (state.status === 'joined') trackLead('Waitlist');
  }, [state.status]);
  const errors = state.status === 'invalid' ? state.errors : {};

  if (state.status === 'joined') {
    return (
      <div role="status" className="rounded-card border border-sand bg-white p-6">
        <h3 className="text-xl">You&apos;re on the list</h3>
        <p className="mt-2 text-muted">
          Thank you. We&apos;ll email you when Hawl opens. You can ask us to remove you at any time.
        </p>
      </div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      className="space-y-5 rounded-card border border-sand bg-white p-6"
    >
      <TextField
        id="waitlist-name"
        name="name"
        label="Name"
        autoComplete="name"
        maxLength={100}
        required
        error={errors.name}
      />
      <TextField
        id="waitlist-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        maxLength={254}
        required
        error={errors.email}
      />
      <TextField
        id="waitlist-phone"
        name="phone"
        type="tel"
        label="Phone number (optional)"
        description="Include your country code, for example +60 12 345 6789."
        autoComplete="tel"
        maxLength={20}
        error={errors.phone}
      />
      <div>
        <div className="flex items-start gap-3">
          <input
            id="waitlist-consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'waitlist-consent-error' : undefined}
            className="mt-1 size-5 accent-emerald-800"
          />
          <label htmlFor="waitlist-consent" className="text-sm text-ink">
            Contact me about the launch of Hawl. See our{' '}
            <Link href="/legal/privacy#waitlist">privacy policy</Link>.
          </label>
        </div>
        {errors.consent && (
          <p id="waitlist-consent-error" className="mt-1.5 text-sm font-medium text-danger">
            {errors.consent}
          </p>
        )}
      </div>
      {state.status === 'failed' && (
        <p role="alert" className="text-sm font-medium text-danger">
          Something went wrong and you were not added. Please try again in a moment.
        </p>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? 'Joining…' : 'Join the waitlist'}
      </Button>
    </form>
  );
}
