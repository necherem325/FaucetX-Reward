import { Link } from 'react-router-dom';
import { Home, SearchX } from 'lucide-react';
import PageLayout from '../layouts/PageLayout';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <PageLayout>
      <Seo
        title="Page Not Found — FaucetX Rewards"
        description="The page you are looking for does not exist."
        path="/404"
      />
      <section className="flex min-h-[70vh] items-center justify-center px-5">
        <div className="text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-500/25 bg-accent-500/10 text-accent-300">
            <SearchX className="h-7 w-7" aria-hidden />
          </span>
          <h1 className="mt-8 font-display text-3xl font-semibold text-ink-100 sm:text-4xl">
            Page not found
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base text-ink-400">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link to="/" className="btn-primary mt-8">
            <Home className="h-4 w-4" aria-hidden />
            Back to Home
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
