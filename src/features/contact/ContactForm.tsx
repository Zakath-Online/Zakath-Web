'use client';

import { useActionState, useEffect } from 'react';
import { TextField, inputClass } from '@/components/forms/TextField';
import { Button } from '@/components/ui/Button';
import { trackLead } from '@/lib/analytics';
import { cn } from '@/lib/cn';
import { sendContact, type ContactState } from './actions';
import { CONTACT_TOPICS } from './contact';

const initial: ContactState = { status: 'idle' };

function FieldError({ id, error }: { id: string; error: string | undefined }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-danger">
      {error}
    </p>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  useEffect(() => {
    if (state.status === 'sent') trackLead('Contact');
  }, [state.status]);
  const errors = state.status === 'invalid' ? state.errors : {};

  if (state.status === 'sent') {
    return (
      <div role="status" className="rounded-card border border-sand bg-white p-6">
        <h3 className="text-xl">Message sent</h3>
        <p className="mt-2 text-muted">
          Thank you. A member of the team will reply by email, usually within a few days.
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
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="contact-name"
          name="name"
          label="Name"
          autoComplete="name"
          maxLength={100}
          required
          error={errors.name}
        />
        <TextField
          id="contact-email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          maxLength={254}
          required
          error={errors.email}
        />
      </div>
      <div>
        <label htmlFor="contact-category" className="block text-sm font-medium text-ink">
          Topic
        </label>
        <select
          id="contact-category"
          name="category"
          defaultValue=""
          required
          aria-invalid={errors.category ? true : undefined}
          aria-describedby={errors.category ? 'contact-category-error' : undefined}
          className={cn(inputClass, 'mt-1.5')}
        >
          <option value="" disabled>
            Choose a topic
          </option>
          {CONTACT_TOPICS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
        <FieldError id="contact-category" error={errors.category} />
      </div>
      <TextField
        id="contact-subject"
        name="subject"
        label="Summary"
        maxLength={120}
        required
        error={errors.subject}
      />
      <div>
        <label htmlFor="contact-body" className="block text-sm font-medium text-ink">
          Message
        </label>
        <p id="contact-body-description" className="mt-1 text-sm text-muted">
          Please do not include amounts, account numbers or passwords.
        </p>
        <textarea
          id="contact-body"
          name="body"
          rows={6}
          maxLength={5000}
          required
          aria-invalid={errors.body ? true : undefined}
          aria-describedby={
            errors.body ? 'contact-body-description contact-body-error' : 'contact-body-description'
          }
          className={cn(inputClass, 'mt-1.5 min-h-32')}
        />
        <FieldError id="contact-body" error={errors.body} />
      </div>
      {state.status === 'failed' && (
        <p role="alert" className="text-sm font-medium text-danger">
          Your message could not be sent. Please try again in a moment.
        </p>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  );
}
