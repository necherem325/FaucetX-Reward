import type { ReactNode } from 'react';
import PageLayout from '../layouts/PageLayout';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { LEGAL_PLACEHOLDERS } from '../lib/constants';

type Section = {
  heading: string;
  body: ReactNode;
};

const sections: Section[] = [
  {
    heading: '1. Agreement and operator',
    body: (
      <>
        <p>
          These Terms of Service (&quot;Terms&quot;) govern your access to and use of FaucetX
          Rewards (the &quot;Platform&quot;), a Telegram-based rewards and advertising ecosystem
          operated by {LEGAL_PLACEHOLDERS.operatorIdentity}.
        </p>
        <p>
          By opening or using the FaucetX Mini App or this website, you agree to these Terms. If
          you do not agree, do not use the Platform.
        </p>
      </>
    ),
  },
  {
    heading: '2. Platform eligibility',
    body: (
      <>
        <ul>
          <li>You must have a Telegram account in good standing to use the Mini App.</li>
          <li>
            You must meet any minimum age or other eligibility requirements applicable in your
            jurisdiction: {LEGAL_PLACEHOLDERS.governingLaw}.
          </li>
          <li>
            We may refuse access or participation where eligibility requirements are not met or
            where these Terms are violated.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: '3. Account responsibilities',
    body: (
      <>
        <ul>
          <li>You are responsible for the activity carried out through your Telegram account.</li>
          <li>You must not share your account access with others or use another person&apos;s account.</li>
          <li>
            Providing false, misleading or automated participation (including bots, scripts or
            emulated engagement) is prohibited.
          </li>
          <li>You must keep your participation within the rules of each campaign or activity.</li>
        </ul>
      </>
    ),
  },
  {
    heading: '4. FCX in-app reward balances',
    body: (
      <>
        <p>
          FCX is the Platform&apos;s in-app reward unit. FCX balances reflect participation within
          the FaucetX ecosystem and are subject to platform rules.
        </p>
        <p>
          <strong>
            FCX must not be represented as a guaranteed stablecoin, an exchange-listed token or an
            independently transferable cryptocurrency.
          </strong>{' '}
          Nothing on this website or within the Mini App constitutes an offer of, or a promise of
          value or returns for, any financial instrument.
        </p>
        <p>
          The treatment, availability and use of FCX balances may change as the Platform evolves,
          within the limits of these Terms.
        </p>
      </>
    ),
  },
  {
    heading: '5. Sponsored campaign participation',
    body: (
      <>
        <ul>
          <li>
            Earning activities and sponsored campaigns are provided as described in each
            campaign&apos;s instructions and are subject to availability.
          </li>
          <li>
            Rewards are granted where participation requirements are genuinely met, as determined
            by the Platform&apos;s checks.
          </li>
          <li>
            Attempts to manipulate campaigns or to claim rewards without genuine participation are
            treated as fraudulent engagement and may lead to reversal of rewards and account
            restrictions.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: '6. Advertiser responsibilities',
    body: (
      <>
        <ul>
          <li>
            Advertisers are solely responsible for their campaigns, including their content,
            targeting and any offers made to users.
          </li>
          <li>
            Campaigns must comply with these Terms, the Platform&apos;s campaign rules and
            applicable law. Prohibited content includes, without limitation, illegal goods or
            services, malware, deceptive schemes and content infringing others&apos; rights.
          </li>
          <li>
            The Platform may review, reject, pause or remove campaigns, and may adjust campaign
            delivery where rules are breached.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: '7. Deposits and withdrawals',
    body: (
      <>
        <ul>
          <li>
            Where the Platform offers deposit or withdrawal services, these are provided subject to
            the Platform&apos;s rules and the terms of the relevant third-party payment providers.
          </li>
          <li>
            You are responsible for the accuracy of the details you provide for deposits and
            withdrawals, including destination accounts.
          </li>
          <li>
            Requests may be delayed, limited or refused where checks are required, where limits
            apply or where fraud or misuse is suspected.
          </li>
          <li>
            Fees, minimum amounts and processing details, where applicable, are as stated within the
            Mini App.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: '8. Campaign approval and moderation',
    body: (
      <ul>
        <li>
          Campaigns may be subject to review before and after publication. Approval does not
          constitute an endorsement of the advertiser or its offer.
        </li>
        <li>
          The Platform may moderate, restrict or end any campaign that breaches these Terms or
          applicable law, and may report illegal content where required.
        </li>
        <li>
          Availability of campaigns may vary by user, time and other factors decided by the
          Platform.
        </li>
      </ul>
    ),
  },
  {
    heading: '9. Prohibited activities and fraudulent engagement',
    body: (
      <>
        <p>You must not, in connection with the Platform:</p>
        <ul>
          <li>Use bots, scripts, emulators, multiple or fake accounts, or other means of artificial engagement.</li>
          <li>Reverse-engineer, probe, disrupt or circumvent the Platform or its security measures.</li>
          <li>Misrepresent FCX or the Platform to third parties, including as an investment or stablecoin.</li>
          <li>Engage in fraud, money-laundering or any illegal activity through the Platform.</li>
          <li>Abuse referral features, including self-referrals or incentivised sign-ups outside the rules.</li>
        </ul>
        <p>
          Breach of this section may lead to reversal of rewards, suspension or restriction of your
          account, and forfeiture of balances, as permitted by these Terms.
        </p>
      </>
    ),
  },
  {
    heading: '10. Service availability and maintenance',
    body: (
      <p>
        The Platform is provided on an &quot;as is&quot; and &quot;as available&quot; basis.
        Features may be added, changed, suspended or discontinued, and maintenance may limit
        availability from time to time. We do not warrant uninterrupted access to the Platform or
        any particular level of campaign availability.
      </p>
    ),
  },
  {
    heading: '11. Account restrictions',
    body: (
      <p>
        We may limit, suspend or restrict accounts where reasonably required to protect the
        Platform, its users or compliance with these Terms or applicable law, including where
        fraudulent engagement or a serious breach is suspected. Where practicable, we will inform
        you of a restriction and how it may be reviewed.
      </p>
    ),
  },
  {
    heading: '12. Dispute and support procedures',
    body: (
      <>
        <p>
          For questions, complaints or disputes, contact support through the channels published in
          the Mini App or on this website. Please include relevant details so the request can be
          reviewed.
        </p>
        <p>
          The governing law and venue for disputes are: {LEGAL_PLACEHOLDERS.governingLaw}.
        </p>
      </>
    ),
  },
  {
    heading: '13. Changes to these Terms',
    body: (
      <p>
        We may update these Terms from time to time. The current version is identified by its
        effective date: {LEGAL_PLACEHOLDERS.effectiveDate}. Continued use of the Platform after an
        update constitutes acceptance of the revised Terms.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <PageLayout>
      <Seo
        title="Terms of Service — FaucetX Rewards"
        description="The terms governing use of the FaucetX Rewards platform: eligibility, FCX in-app reward balances, campaigns, deposits and withdrawals."
        path="/terms"
      />

      <PageHeader eyebrow="Legal" title="Terms of Service">
        <p>
          Effective date: {LEGAL_PLACEHOLDERS.effectiveDate}. These Terms apply to all users of the
          FaucetX Rewards Mini App and website.
        </p>
      </PageHeader>

      <section className="pb-24">
        <div className="container-x max-w-3xl space-y-5">
          {sections.map((section, i) => (
            <Reveal key={section.heading} delay={i * 40}>
              <article className="card p-8">
                <h2 className="font-display text-xl font-semibold text-ink-100">
                  {section.heading}
                </h2>
                <div className="legal-body mt-4">{section.body}</div>
              </article>
            </Reveal>
          ))}

          <p className="px-2 pt-2 text-xs leading-relaxed text-ink-500">
            Bracketed entries are placeholders for operator-specific details and will be completed
            before the terms are finalised.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
