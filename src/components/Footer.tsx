import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import Logo from './Logo';
import { TELEGRAM_URL } from '../lib/constants';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-navy-900/60">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label="FaucetX Rewards home" className="inline-block">
            <Logo size="sm" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-400">
            A Telegram-based rewards and advertising ecosystem connecting users and advertisers
            through digital engagement.
          </p>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-ink-100 transition-colors hover:border-accent-500/40 hover:bg-accent-500/10"
          >
            <Send className="h-4 w-4 text-accent-400" aria-hidden />
            Open in Telegram
          </a>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/" className="link-muted">Home</Link></li>
            <li><Link to="/about" className="link-muted">About</Link></li>
            <li><Link to="/contact" className="link-muted">Contact</Link></li>
            <li>
              <a href="/#features" className="link-muted">Features</a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Legal</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/privacy" className="link-muted">Privacy Policy</Link></li>
            <li><Link to="/terms" className="link-muted">Terms of Service</Link></li>
            <li>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link-muted inline-flex items-center gap-1.5"
              >
                Telegram
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink-500 sm:flex-row">
          <p>&copy; {YEAR} FaucetX Rewards. All rights reserved.</p>
          <p>FCX is an in-app reward unit, not an exchange-listed token.</p>
        </div>
      </div>
    </footer>
  );
}
