import { ArrowRight, Megaphone, Sparkles, Users, Wallet } from 'lucide-react';
import Reveal from '../components/Reveal';
import { TELEGRAM_URL } from '../lib/constants';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Earn Rewards',
    description:
      'Participate in available engagement activities and sponsored campaigns inside the FaucetX ecosystem to earn FCX rewards, subject to platform rules.',
    alt: 'Earning FCX rewards through sponsored engagement activities',
  },
  {
    icon: Megaphone,
    title: 'Advertise',
    description:
      'Create sponsored Telegram campaigns and reach relevant audiences through the FaucetX ecosystem, with campaign tools built for advertisers.',
    alt: 'Sponsored Telegram campaigns for advertisers',
  },
  {
    icon: Wallet,
    title: 'Digital Wallet',
    description:
      'Manage supported balances and use available deposit and withdrawal services within your FaucetX account.',
    alt: 'Digital wallet for supported balances, deposits and withdrawals',
  },
  {
    icon: Users,
    title: 'Referral Program',
    description:
      'Invite others to the platform and participate in the referral programme according to platform rules.',
    alt: 'Referral programme for inviting others',
  },
] as const;

export default function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-accent-500/10 blur-[130px]"
      />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Features</p>
          <h2 className="section-heading mt-4">One ecosystem, four core capabilities</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-400 sm:text-lg">
            FaucetX brings earning activities, advertising tools, wallet functionality and referrals
            together inside a single Telegram Mini App experience.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 90} className="h-full">
              <article className="card card-hover group flex h-full flex-col p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-300 transition-colors duration-300 group-hover:bg-accent-500/20">
                  <feature.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold text-ink-100">
                  {feature.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-400">
                  {feature.description}
                </p>
                <span className="sr-only">{feature.alt}</span>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-12 text-center">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary group"
          >
            Explore FaucetX in Telegram
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
