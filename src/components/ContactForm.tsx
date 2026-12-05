'use client';

import { useRef, useState, type FormEvent } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm({ email }: { email: string }) {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!form.current) return;
    setStatus('sending');
    try {
      // Loaded on submit so the email SDK never weighs down the first page load.
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form.current,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! },
      );
      form.current.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form ref={form} className="form" onSubmit={onSubmit}>
      <label>
        Name
        <input name="from_name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="from_email" type="email" required autoComplete="email" />
      </label>
      <label>
        Message
        <textarea name="message" required />
      </label>
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="form-status" role="status">
        {status === 'sent' && 'Thanks, your message is on its way.'}
        {status === 'error' && (
          <>
            That didn&apos;t go through. Please email me directly at <a href={`mailto:${email}`}>{email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
