import { ArrowRight, Bot, ExternalLink, ListChecks, Wallet2 } from 'lucide-react';
import PageLayout from '../layouts/PageLayout';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import Features from '../sections/Features';
import HeroVisual from '../sections/HeroVisual';
import { SITE_DESCRIPTION, TELEGRAM_URL } from '../lib/constants';

const STEPS = [
  {
    icon: Bot,
    title: 'Open FaucetX through Telegram',
    description:
      'Launch the FaucetX Mini App directly from Telegram — no separate download required.',
  },
  {
    icon: ListChecks,
    title: 'Explore earning and advertising features',
    description:
      'Browse available engagement activities, sponsored campaigns, wallet services and referral options.',
  },
  {
    icon: Wallet2,
    title: 'Participate and manage your rewards',
    description:
      'Take part in activities and manage your FCX reward balances through the platform, per its rules.',
  },
] as const;

export default function Home() {
  return (
    <PageLayout>
      <Seo
        title="FaucetX Rewards — Telegram-Powered Rewards & Advertising Ecosystem"
        description={SITE_DESCRIPTION}
        path="/"
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-200px] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-accent-500/15 blur-[150px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
        />
        <div className="container-x relative grid items-center gap-14 pb-20 pt-16 sm:pt-24 lg:grid-cols-2 lg:gap-10 lg:pb-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-1.5 text-xs font-medium text-accent-300">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
              Telegram-powered ecosystem
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink-100 sm:text-5xl lg:text-6xl">
              Earn. <span className="text-gradient">Advertise.</span> Grow.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-400 sm:text-lg">
              Welcome to FaucetX Rewards, a Telegram-powered rewards and advertising ecosystem
              connecting users and advertisers through digital engagement.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group"
              >
                Launch FaucetX
                <ExternalLink
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
              <a href="#features" className="btn-secondary">
                Explore Features
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
            <p className="mt-8 text-xs leading-relaxed text-ink-500">
              FCX is an in-app reward unit. It is not represented as a guaranteed stablecoin or an
              exchange-listed token.
            </p>
          </div>

          <div className="animate-fade-up [animation-delay:150ms] lg:pl-6">
            <HeroVisual />
          </div>
        </div>
      </section>

      <Features />

      {/* How it works */}
      <section className="border-y border-white/[0.06] bg-navy-900/50 py-24 sm:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How it works</p>
            <h2 className="section-heading mt-4">Get started in three simple steps</h2>
          </Reveal>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 110} className="h-full">
                <li className="card card-hover relative h-full p-7">
                  <span className="font-display text-5xl font-bold text-white/[0.07]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-[-28px] flex h-12 w-12 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-300">
                    <step.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink-100">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-400">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={220} className="mt-12 text-center">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group"
            >
              Launch FaucetX
              <ExternalLink
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </Reveal>
        </div>
      </section>

      {/* About teaser */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="section-heading mt-4">
              Built for users and advertisers, inside Telegram
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-400 sm:text-lg">
              FaucetX Rewards is a Telegram-based digital rewards and advertising ecosystem designed
              to connect advertisers with users through sponsored engagement opportunities.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-400">
              The platform combines earning activities, advertiser campaign tools, wallet
              functionality and referral features within one Telegram Mini App experience.
            </p>
            <a
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent-400 transition-colors hover:text-accent-300"
            >
              Learn more about FaucetX
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </Reveal>
          <Reveal delay={140}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: 'Ecosystem', value: 'Telegram-based' },
                { label: 'Reward unit', value: 'FCX (in-app)' },
                { label: 'For users', value: 'Earn & refer' },
                { label: 'For advertisers', value: 'Sponsored campaigns' },
              ].map((item) => (
                <div key={item.label} className="card p-6">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-ink-500">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-ink-100">{item.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 sm:pb-28">
        <div className="container-x">
          <Reveal>
            <div className="card relative overflow-hidden rounded-3xl px-8 py-16 text-center sm:px-16">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,127,255,0.18),transparent_60%)]"
              />
              <div className="relative">
                <h2 className="section-heading mx-auto max-w-2xl">
                  Ready to explore the FaucetX ecosystem?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-400">
                  Open FaucetX Rewards in Telegram to discover earning activities, advertising
                  tools and wallet services.
                </p>
                <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary group"
                  >
                    Launch FaucetX
                    <ExternalLink
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </a>
                  <a href="/contact" className="btn-secondary">
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  );
}
