import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Reveal from "@/components/motion/Reveal";
import CTASection from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Maplecode — how we collect, use, and protect your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="pt-32 pb-4 md:pt-40">
        <div className="container-wide">
          <Reveal>
            <Breadcrumb items={[{ label: "Privacy Policy" }]} />
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-8 text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              Privacy Policy
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 pt-10">
        <div className="container-wide max-w-[900px]">
          <Reveal>
            <p className="mb-1 leading-relaxed text-ink-soft">
              <span className="font-bold text-ink">Last updated:</span> November 03, 2025
            </p>
            <p className="leading-relaxed text-ink-soft">
              <span className="font-bold text-ink">Effective as of:</span> November 01, 2025
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h2 className="mb-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink">
              Who We Are
            </h2>
            <p className="mb-2 leading-relaxed text-ink-soft">
              Maplecode Pvt. Ltd. is a global{" "}
              <Link href="/software-development-services" className="text-accent underline underline-offset-2">
                software development
              </Link>{" "}
              and{" "}
              <Link href="/it-consulting-services" className="text-accent underline underline-offset-2">
                IT consulting company
              </Link>{" "}
              with development office in Mohali, India, and presence across the United States,
              United Kingdom, Australia, Canada and the United Arab Emirates.
            </p>
            <p className="leading-relaxed text-ink-soft">
              This Privacy Policy explains how we collect, use, share, and protect your personal
              information when you visit our website{" "}
              <a href="https://www.maplecode.com" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
                https://www.maplecode.com
              </a>{" "}
              or use our related services.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h3 className="mb-4 text-xl font-bold text-ink">Scope of this Policy</h3>
            <p className="mb-2 font-bold text-ink-soft">This policy applies to:</p>
            <ul className="mb-4 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Visitors to our website.</li>
              <li>Clients and potential clients engaging with our services.</li>
              <li>Business partners, vendors, and affiliates interacting with Maplecode</li>
            </ul>
            <p className="mb-2 font-bold text-ink-soft">This policy does not cover:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Offline interactions (e.g., trade shows, in-person meetings).</li>
              <li>Third-party websites linked from our platform.</li>
              <li>Data collected under separate client or employment agreements.</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              Maplecode operates globally, and your personal data may be processed and stored
              in countries outside your own. We ensure that all cross-border data transfers comply
              with applicable data protection laws.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h3 className="mb-5 text-xl font-bold text-ink">The Personal Data We Collect</h3>

            <h5 className="mb-2 font-bold text-ink">Data You Provide Directly</h5>
            <p className="mb-2 font-bold text-ink-soft">We may collect the following information when you contact us or use our services:</p>
            <ul className="mb-6 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Name, email address, phone number</li>
              <li>Company name, job title, and location</li>
              <li>Project details, messages, and inquiries</li>
            </ul>

            <h5 className="mb-2 font-bold text-ink">Data Collected Automatically</h5>
            <p className="mb-2 font-bold text-ink-soft">When you visit our website, we automatically collect certain data such as:</p>
            <ul className="mb-6 list-disc space-y-1 pl-6 text-ink-soft">
              <li>IP address and approximate geographic location</li>
              <li>Browser type and version</li>
              <li>Device information (operating system, screen size, etc.)</li>
              <li>Website usage data (pages visited, time spent, click paths)</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h5 className="mb-2 font-bold text-ink">Data from Third Parties</h5>
            <p className="mb-2 font-bold text-ink-soft">We may receive data from:</p>
            <ul className="mb-6 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Public databases and professional platforms (e.g., LinkedIn)</li>
              <li>Marketing and analytics partners</li>
              <li>Affiliates or referral partners</li>
            </ul>

            <h5 className="mb-2 font-bold text-ink">Sensitive Data</h5>
            <p className="leading-relaxed text-ink-soft">
              Maplecode does <strong>not</strong> collect sensitive personal data (e.g.,
              financial, biometric, or health-related information) through its website.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h3 className="mb-4 text-xl font-bold text-ink">How and Why We Use Your Personal Data</h3>
            <p className="mb-2 font-bold text-ink-soft">We process personal data for purposes including:</p>
            <ul className="mb-6 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Responding to your inquiries or requests</li>
              <li>Providing information about our products and services</li>
              <li>Sending newsletters or promotional communications (with your consent)</li>
              <li>Improving our website performance and user experience</li>
              <li>Conducting analytics and research</li>
              <li>Ensuring website security and fraud prevention</li>
              <li>Complying with legal or regulatory obligations</li>
            </ul>

            <h4 className="mb-2 font-bold text-ink">Legal Basis for Processing (EU/UK Users)</h4>
            <p className="mb-2 font-bold text-ink-soft">If you are located in the EU or UK, our processing is based on:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Your consent</li>
              <li>Performance of a contract or pre-contractual steps</li>
              <li>Compliance with legal obligations</li>
              <li>Legitimate interests pursued by Maplecode</li>
            </ul>
            <p className="mb-6 leading-relaxed text-ink-soft">
              You can opt out of marketing communications at any time by clicking the
              &ldquo;unsubscribe&rdquo; link in our emails or contacting us directly.
            </p>

            <h4 className="mb-2 font-bold text-ink">How We Share / Disclose Your Personal Data</h4>
            <p className="mb-2 font-bold text-ink-soft">We may share your data with:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Affiliates and subsidiaries within the Maplecode Group</li>
              <li>Service providers assisting with hosting, analytics, email delivery, or customer support</li>
              <li>Business partners or marketing agencies involved in campaigns or referrals</li>
              <li>Legal or governmental authorities when required by law</li>
            </ul>
            <p className="mb-3 leading-relaxed text-ink-soft">
              We only share data for legitimate business purposes and under contractual obligations
              ensuring confidentiality and data protection.
            </p>
            <p className="mb-1 font-bold text-ink">Cross-border Transfers:</p>
            <p className="leading-relaxed text-ink-soft">
              Your data may be transferred to and processed in countries outside your own,
              including the US, UK, and India. We ensure adequate safeguards (such as standard
              contractual clauses) are in place for such transfers.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h4 className="mb-2 font-bold text-ink">Cookies &amp; Similar Technologies</h4>
            <p className="mb-2 font-bold text-ink-soft">We use cookies and similar technologies to:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Enable website functionality and security</li>
              <li>Analyze site usage and improve performance</li>
              <li>Remember your preferences and settings</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              You can control or disable cookies through your browser settings. For detailed
              information, please review our{" "}
              <Link href="/cookie-policy" className="text-accent underline underline-offset-2">
                Cookie Policy
              </Link>.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h4 className="mb-2 font-bold text-ink">Data Retention</h4>
            <p className="mb-3 leading-relaxed text-ink-soft">
              We retain personal data only as long as necessary for the purposes described in this
              policy, or as required by law.
            </p>
            <p className="mb-2 font-bold text-ink-soft">For example:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Contact form inquiries may be stored for up to 2 years.</li>
              <li>Contract-related data may be retained for up to 7 years for audit or legal purposes.</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              Once the retention period expires, we securely delete or anonymize your data.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h4 className="mb-2 font-bold text-ink">Security of Your Personal Data</h4>
            <p className="mb-2 font-bold text-ink-soft">
              We implement industry-standard measures to protect your data, including:
            </p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Encryption of data in transit and at rest</li>
              <li>Role-based access controls</li>
              <li>Regular security audits and monitoring</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              While we strive to protect your personal data, no method of transmission over the
              Internet is completely secure. We cannot guarantee absolute security.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h4 className="mb-2 font-bold text-ink">Your Rights</h4>
            <p className="mb-2 font-bold text-ink-soft">Depending on your jurisdiction, you may have the right to:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Access your personal data</li>
              <li>Request correction or deletion</li>
              <li>Object to or restrict processing</li>
              <li>Withdraw consent (where applicable)</li>
              <li>Request data portability</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              To exercise these rights, please contact us at{" "}
              <a href="mailto:info@maplecode.com" className="text-accent underline underline-offset-2">
                info@maplecode.com
              </a>. We will respond within applicable legal timeframes.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h4 className="mb-2 font-bold text-ink">Changes to This Privacy Policy</h4>
            <p className="mb-2 leading-relaxed text-ink-soft">
              We may update this policy from time to time to reflect changes in our practices or
              legal requirements.
            </p>
            <p className="leading-relaxed text-ink-soft">
              Any significant changes will be posted on this page, and, where appropriate, we will
              notify you via email or website notice.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h4 className="mb-4 font-bold text-ink">How to Contact Us</h4>
            <p className="mb-1 font-bold text-ink-soft">Data Protection Contact:</p>
            {/* TODO: replace with Maplecode's own registered entity name and address
                before this page goes live. */}
            <p className="text-ink-soft">[Registered entity name]</p>
            <p className="text-ink-soft">[Registered office address]</p>
            <a href="mailto:info@maplecode.com" className="text-accent underline underline-offset-2">
              info@maplecode.com
            </a>
            <p className="mt-3 leading-relaxed text-ink-soft">
              For privacy-related inquiries or complaints, please reach out to us at the above
              contact details.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h4 className="mb-4 font-bold text-ink">Additional Notices</h4>
            <p className="mb-1 font-bold text-ink-soft">For EU/UK Users:</p>
            <p className="mb-3 leading-relaxed text-ink-soft">We comply with GDPR requirements for data transfers and processing.</p>
            <p className="mb-1 font-bold text-ink-soft">For California (CCPA) and India Users:</p>
            <p className="mb-3 leading-relaxed text-ink-soft">
              You may request information on how your data is collected, shared, and used, or
              request deletion by contacting us at{" "}
              <a href="mailto:info@maplecode.com" className="text-accent underline underline-offset-2">
                info@maplecode.com
              </a>.
            </p>
            <p className="mb-2 font-bold text-ink-soft">Please also review our:</p>
            <ul className="list-disc space-y-1 pl-6 text-ink-soft">
              <li><Link href="/terms-conditions" className="text-accent underline underline-offset-2">Terms of Use</Link></li>
              <li><Link href="/cookie-policy" className="text-accent underline underline-offset-2">Cookie Policy</Link></li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
