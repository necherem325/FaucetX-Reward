type LogoProps = {
  size?: 'sm' | 'md' | 'lg';
};

const sizes = {
  sm: { box: 'h-9 w-9 rounded-lg', icon: 'h-4.5 w-4.5', text: 'text-base' },
  md: { box: 'h-11 w-11 rounded-xl', icon: 'h-5 w-5', text: 'text-lg' },
  lg: { box: 'h-14 w-14 rounded-2xl', icon: 'h-7 w-7', text: 'text-2xl' },
} as const;

export default function Logo({ size = 'md' }: LogoProps) {
  const s = sizes[size];
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`flex ${s.box} items-center justify-center overflow-hidden border border-white/10 bg-white/[0.03] shadow-[0_0_24px_rgba(46,127,255,0.18)]`}
      >
        <img
          src="/FaucetX_Logo_Transparent_(1).png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-contain"
        />
      </span>
      <span className={`${s.text} font-display font-semibold tracking-tight text-ink-100`}>
        Faucet<span className="text-accent-400">X</span>
        <span className="ml-1.5 hidden font-sans text-xs font-medium uppercase tracking-[0.18em] text-ink-400 sm:inline">
          Rewards
        </span>
      </span>
    </span>
  );
}
