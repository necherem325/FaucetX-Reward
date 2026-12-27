import { Bot, Megaphone, ShieldCheck, Users, Wallet } from 'lucide-react';
import PageLayout from '../layouts/PageLayout';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { SITE_DESCRIPTION, TELEGRAM_URL } from '../lib/constants';

const PILLARS = [
  {
    icon: Bot,
    title: 'Telegram-native',
    description:
      'FaucetX operates as a Telegram Mini App, letting users access the platform directly within Telegram without a separate installation.',
  },
  {
    icon: Megaphone,
    title: 'Campaign tools for advertisers',
    description:
      'Advertisers can create and manage sponsored Telegram campaigns aimed at relevant audiences across the ecosystem.',
  },
  {
    icon: Wallet,
    title: 'Wallet functionality',
    description:
      'Users can manage supported balances and make use of available deposit and withdrawal services offered by the platform.',
  },
  {
    icon: Users,
    title: 'Community and referrals',
    description:
      'Referral features let users invite others and take part in the programme according to platform rules.',
  },
] as const;

export default function About() {
  return (
    <PageLayout>
      <Seo
        title="About — FaucetX Rewards"
        description="Learn about FaucetX Rewards, a Telegram-based digital rewards and advertising ecosystem connecting advertisers with users through sponsored engagement."
        path="/about"
      />

      <PageHeader eyebrow="About" title="A rewards and advertising ecosystem, built on Telegram">
        <p>{SITE_DESCRIPTION}.</p>
      </PageHeader>

      <section className="pb-20">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-ink-100">Our platform</h2>
              <p className="mt-5 text-sm leading-relaxed text-ink-400 sm:text-base">
                FaucetX Rewards is a Telegram-based digital rewards and advertising ecosystem
                designed to connect advertisers with users through sponsored engagement
                opportunities.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-400 sm:text-base">
                The platform combines earning activities, advertiser campaign tools, wallet
                functionality and referral features within one Telegram Mini App experience.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-400 sm:text-base">
                Users can take part in available engagement activities and sponsored campaigns to
                earn FCX rewards, while advertisers gain a channel for reaching audiences through
                sponsored Telegram campaigns.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card h-full p-8 sm:p-10">
              <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-ink-100">
                <ShieldCheck className="h-6 w-6 text-accent-400" aria-hidden />
                Transparency about FCX
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ink-400 sm:text-base">
                FCX is the platform&apos;s in-app reward unit. Balances reflect participation within
                the FaucetX ecosystem and are subject to platform rules.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-400 sm:text-base">
                FCX is not represented as a guaranteed stablecoin, an exchange-listed token or an
                independently transferable cryptocurrency. Nothing on this website should be read as
                a promise of value or returns.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-400 sm:text-base">
                Features such as deposits, withdrawals and referrals are provided under the
                platform&apos;s rules and may change as the service evolves.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-navy-900/50 py-20">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What the ecosystem covers</p>
            <h2 className="section-heading mt-4">Core pillars of the platform</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 90} className="h-full">
                <article className="card card-hover h-full p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-300">
                    <pillar.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink-100">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-400">{pillar.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={220} className="mt-12">
            <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-100">
                  See it for yourself
                </h3>
                <p className="mt-2 text-sm text-ink-400">
                  Open FaucetX Rewards directly in Telegram to explore the ecosystem.
                </p>
              </div>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0"
              >
                Launch FaucetX
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  );
}
