import { useState, type FormEvent } from 'react';
import { AlertTriangle, Mail, MessageSquare, Send, User } from 'lucide-react';
import PageLayout from '../layouts/PageLayout';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CONTACT_DETAILS } from '../lib/constants';

type FormStatus = 'idle' | 'error' | 'success';

const SUBJECTS = [
  'General enquiry',
  'Support request',
  'Advertiser enquiry',
  'Report an issue',
];

const inputClass =
  'w-full rounded-xl border border-white/10 bg-navy-800/80 px-4 py-3 text-sm text-ink-100 placeholder:text-ink-500 transition-colors focus:border-accent-500/60 focus:outline-none';

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [subject, setSubject] = useState(SUBJECTS[0]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('error');
  };

  return (
    <PageLayout>
      <Seo
        title="Contact — FaucetX Rewards"
        description="Get in touch with the FaucetX Rewards team for support, advertiser enquiries and general questions."
        path="/contact"
      />

      <PageHeader eyebrow="Contact" title="Get in touch with the FaucetX team">
        <p>
          Questions about the platform, your account or advertising opportunities? Reach out
          through the channels below.
        </p>
      </PageHeader>

      <section className="pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: 'Official support email',
                  value: CONTACT_DETAILS.email,
                  href: CONTACT_DETAILS.emailUrl,
                },
                {
                  icon: Send,
                  label: 'Telegram support',
                  value: CONTACT_DETAILS.telegram,
                  href: CONTACT_DETAILS.telegram,
                },
                {
                  icon: MessageSquare,
                  label: 'Advertiser enquiries',
                  value: CONTACT_DETAILS.telegram,
                  href: CONTACT_DETAILS.telegram,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('https://') ? '_blank' : undefined}
                  rel={item.href.startsWith('https://') ? 'noopener noreferrer' : undefined}
                  className="card flex items-start gap-4 p-6 hover:border-accent-500/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-300">
                    <item.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-ink-100">{item.label}</h2>
                    <p className="mt-1 break-words text-sm text-ink-400">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-ink-100">Send a message</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">
                Fill in the form below and our team will get back to you.
              </p>

              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-xl border border-warning-500/30 bg-warning-500/[0.08] p-4"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning-400" aria-hidden />
                <p className="text-sm leading-relaxed text-ink-300">
                  This form is not yet connected to a mailbox. Please use the official support email
                  to reach the team directly while this integration is completed.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate={false}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink-100">
                      Name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" aria-hidden />
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink-100">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" aria-hidden />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium text-ink-100">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={inputClass}
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s} className="bg-navy-800">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink-100">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="How can we help?"
                    className={`${inputClass} resize-y`}
                  />
                </div>

                {status === 'error' && (
                  <p role="alert" className="text-sm text-warning-400">
                    The form is not connected yet — please email us directly instead.
                  </p>
                )}

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send message
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  );
}
