'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type Status = 'idle' | 'loading' | 'success' | 'error';

const INPUT_CLASSES =
  'w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-gray-500 transition focus:border-purple-400/50 focus:outline-none focus:ring-2 focus:ring-purple-500/40';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

    try {
      const res = await fetch('https://formspree.io/f/xeogypvl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
            Get in touch
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Contact Me
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Have a project, internship opportunity, or collaboration in mind?
            Send a message below or email me directly at{' '}
            <a
              href="mailto:rahul2005arch@gmail.com"
              className="text-purple-300 underline-offset-4 transition-colors hover:text-purple-200 hover:underline"
            >
              rahul2005arch@gmail.com
            </a>
            .
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="mx-auto mt-12 max-w-xl space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
              autoComplete="name"
              className={INPUT_CLASSES}
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
              autoComplete="email"
              className={INPUT_CLASSES}
            />
          </div>

          <textarea
            name="message"
            placeholder="Your message"
            required
            rows={5}
            className={INPUT_CLASSES}
          />

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full rounded-xl bg-purple-500 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:bg-purple-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === 'loading' ? 'Sending…' : 'Send Message'}
          </button>

          <div aria-live="polite">
            {status === 'success' && (
              <p className="text-center text-sm text-green-400">
                Thank you! I&apos;ll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-center text-sm text-red-400">
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
