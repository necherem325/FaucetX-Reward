import type { ReactNode } from 'react';
import Reveal from '../components/Reveal';

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export default function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-accent-500/15 blur-[140px]"
      />
      <div className="container-x relative pb-16 pt-20 sm:pb-20 sm:pt-24">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.15] text-ink-100 sm:text-5xl">
            {title}
          </h1>
          <div className="mt-6 max-w-2xl text-base leading-relaxed text-ink-400 sm:text-lg">
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
