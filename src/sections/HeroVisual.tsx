import { Send, Square, ExternalLink } from 'lucide-react';
import { TELEGRAM_URL } from '../lib/constants';

export default function HeroVisual() {
  return (
    <div
      aria-hidden
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div className="pointer-events-none absolute -inset-8 rounded-[40px] bg-accent-500/15 blur-3xl" />

      <div className="card relative rounded-3xl border-white/10 bg-navy-850/90 p-6 backdrop-blur">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent-500/40 bg-accent-500/15 text-accent-300">
              <Send className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-100">FaucetX Rewards</p>
              <p className="text-[11px] text-ink-500">Telegram Mini App</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-success-500/30 bg-success-500/10 px-2.5 py-1 text-[11px] font-medium text-success-400">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-success-400" />
            Live
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/[0.07] bg-navy-800/80 p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-ink-500">
              Reward unit
            </p>
            <p className="mt-1.5 font-display text-xl font-semibold text-ink-100">FCX</p>
            <p className="mt-1 text-[11px] text-ink-500">In-app reward balance</p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-navy-800/80 p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-ink-500">
              Status
            </p>
            <p className="mt-1.5 font-display text-xl font-semibold text-success-400">Active</p>
            <p className="mt-1 text-[11px] text-ink-500">Engagement hub</p>
          </div>
        </div>

        <div className="mt-3 space-y-3">
          <div className="rounded-xl border border-white/[0.07] bg-navy-800/80 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500/15 text-accent-300">
                  <Square className="h-4 w-4" strokeWidth={2} />
                </span>
                <div>
                  <p className="text-sm font-medium text-ink-100">Sponsored campaign</p>
                  <p className="text-[11px] text-ink-500">Engagement activity</p>
                </div>
              </div>
              <span className="rounded-full border border-accent-500/30 bg-accent-500/10 px-2.5 py-1 text-[11px] font-medium text-accent-300">
                Available
              </span>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-accent-600 to-accent-400" />
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-navy-800/80 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-ink-300">
                  <Send className="h-4 w-4" strokeWidth={2} />
                </span>
                <div>
                  <p className="text-sm font-medium text-ink-100">Wallet services</p>
                  <p className="text-[11px] text-ink-500">Deposits &amp; withdrawals</p>
                </div>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-ink-400">
                Manage
              </span>
            </div>
          </div>
        </div>

        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          className="btn-primary mt-5 w-full"
        >
          Launch FaucetX
          <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
      </div>

      <div className="animate-float-slow absolute -right-4 -top-5 hidden rounded-2xl border border-white/10 bg-navy-800/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
        <p className="text-[11px] font-medium uppercase tracking-wider text-ink-500">Referrals</p>
        <p className="mt-0.5 text-sm font-semibold text-ink-100">Invite &amp; earn</p>
      </div>
    </div>
  );
}
