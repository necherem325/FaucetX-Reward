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
    heading: '1. Introduction',
    body: (
      <>
        <p>
          This Privacy Policy explains how FaucetX Rewards (&quot;FaucetX&quot;, &quot;we&quot;,
          &quot;us&quot;) handles information in connection with the FaucetX Telegram Mini App and
          this website. The operator of the platform is: {LEGAL_PLACEHOLDERS.operatorIdentity}.
        </p>
        <p>
          This policy applies to users of the FaucetX Mini App, visitors to this website and
          advertisers who engage with the platform. Where local laws require a separate privacy
          notice, that notice prevails over this policy.
        </p>
      </>
    ),
  },
  {
    heading: '2. Categories of information we may process',
    body: (
      <>
        <p>Depending on how you use FaucetX, we may process the following categories of information:</p>
        <ul>
          <li>
            <strong>Telegram account identifiers and profile information.</strong> Such as your
            Telegram user identifier and profile details made available to the Mini App when you
            open it.
          </li>
          <li>
            <strong>Account and wallet-related information.</strong> Such as your in-app FCX reward
            balance and settings related to wallet services.
          </li>
          <li>
            <strong>Campaign and task participation records.</strong> Such as activities you join,
            sponsored campaigns you engage with and related completion status.
          </li>
          <li>
            <strong>Transaction and payment references.</strong> Such as references connected to
            available deposit and withdrawal services processed through third-party payment
            providers.
          </li>
          <li>
            <strong>Technical and usage information.</strong> Such as device and connection details
            and how the Mini App or website is accessed and used.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: '3. Purposes of processing',
    body: (
      <>
        <p>We process the information described above to:</p>
        <ul>
          <li>Operate and provide the FaucetX ecosystem, including earning activities and wallet services.</li>
          <li>Administer sponsored campaigns and reward participation in line with platform rules.</li>
          <li>Process references related to deposits and withdrawals through third-party payment providers.</li>
          <li>Administer the referral programme and detect fraud, abuse or prohibited activity.</li>
          <li>Provide support, respond to enquiries and maintain the security of the platform.</li>
          <li>Comply with applicable legal obligations, where required.</li>
        </ul>
      </>
    ),
  },
  {
    heading: '4. Retention',
    body: (
      <p>
        Information is retained for as long as necessary for the purposes described in this policy,
        subject to the retention periods and practices of the operator: {LEGAL_PLACEHOLDERS.retentionPeriods}.
      </p>
    ),
  },
  {
    heading: '5. Security',
    body: (
      <p>
        The platform applies technical and organisational measures intended to protect the
        information it processes. Details of these measures are maintained by the operator: {LEGAL_PLACEHOLDERS.securityMeasures}. No method of
        transmission or storage is completely secure, and we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    heading: '6. Third-party payment providers',
    body: (
      <p>
        Deposit and withdrawal services may be processed by third-party payment providers. When you
        use these services, the relevant provider processes your payment information under its own
        privacy policy. We encourage you to review the provider&apos;s terms and privacy notice
        before using these services. We do not control and are not responsible for third-party
        providers&apos; processing of your information.
      </p>
    ),
  },
  {
    heading: '7. Your rights',
    body: (
      <p>
        Subject to applicable law, you may have rights regarding the information we process about
        you, which may include the right to access, correct, delete or restrict the use of your
        information, or to object to certain processing. To exercise any such right, contact us
        using the details below. We may need to verify your identity before acting on a request.
      </p>
    ),
  },
  {
    heading: '8. Changes to this policy',
    body: (
      <p>
        We may update this Privacy Policy from time to time. The current version is identified by
        its effective date: {LEGAL_PLACEHOLDERS.effectiveDate}. Continued use of the platform after
        an update constitutes acceptance of the revised policy.
      </p>
    ),
  },
  {
    heading: '9. Contact',
    body: (
      <p>
        For privacy questions or requests, contact the operator at: {LEGAL_PLACEHOLDERS.privacyContact}.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <PageLayout>
      <Seo
        title="Privacy Policy — FaucetX Rewards"
        description="How FaucetX Rewards processes Telegram account identifiers, wallet and campaign information, transaction references and usage data."
        path="/privacy"
      />

      <PageHeader eyebrow="Legal" title="Privacy Policy">
        <p>
          Effective date: {LEGAL_PLACEHOLDERS.effectiveDate}. This policy describes how information
          is handled across the FaucetX Rewards ecosystem.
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
            before the policy is finalised.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
