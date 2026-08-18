import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Reveal from "@/components/motion/Reveal";
import CTASection from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using Maplecode's website and services.",
  alternates: { canonical: "/terms-conditions" },
};

export default function TermsConditionsPage() {
  return (
    <>
      <section className="pt-32 pb-4 md:pt-40">
        <div className="container-wide">
          <Reveal>
            <Breadcrumb items={[{ label: "Terms & Conditions" }]} />
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-8 text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              Terms &amp; Conditions
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 pt-10">
        <div className="container-wide max-w-[900px]">
          <Reveal>
            <p><span className="font-bold">Last updated:</span> November 26, 2025</p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <h2 className="mb-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink">
              Welcome to Maplecode
            </h2>
            <p className="mb-2 leading-relaxed text-ink-soft">
              These terms and conditions outline the rules and regulations for the use of Maplecode
              Infotech's Website, located at{" "}
              <a href="https://www.maplecode.com" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
                https://www.maplecode.com/
              </a>.
            </p>
            <p className="mb-2 leading-relaxed text-ink-soft">
              By accessing this Website, we assume you accept these Terms and Conditions in full.
              Do not continue to use Maplecode if you do not agree to all the terms and
              conditions stated on this page.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-4 text-lg font-bold text-ink">Terminology</h4>
            <p className="mb-2 font-bold leading-relaxed text-ink-soft">
              The following terminology applies to these Terms and Conditions, Privacy Statement,
              and Disclaimer Notice, and all Agreements:
            </p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li><span className="font-bold">&ldquo;Client&rdquo;, &ldquo;You&rdquo;, &ldquo;Your&rdquo;</span> refers to you, the person logging on to this website and compliant with the Company&rsquo;s terms and conditions.</li>
              <li><span className="font-bold">&ldquo;The Company&rdquo;, &ldquo;Ourselves&rdquo;, &ldquo;We&rdquo;, &ldquo;Our&rdquo;, and &ldquo;Us&rdquo;</span> refers to Maplecode (Maplecode).</li>
              <li><span className="font-bold">&ldquo;Party&rdquo;, &ldquo;Parties&rdquo;, or &ldquo;Us&rdquo;</span> refers to both the Client and ourselves.</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">
              All terms refer to the offer, acceptance, and consideration of payment necessary to
              undertake our services to the Client in the most appropriate manner for the purpose
              of meeting the Client&rsquo;s needs in respect of the provision of the Company&rsquo;s stated
              services, in accordance with applicable law.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-4 text-lg font-bold text-ink">Cookies</h4>
            <p className="mb-2 leading-relaxed text-ink-soft">
              Unless otherwise stated, Maplecode (Maplecode) and/or its licensors own the
              intellectual property rights for all material on this Website. All intellectual
              property rights are reserved.
            </p>
            <p className="mb-2 leading-relaxed text-ink-soft">
              You may access this Website for your personal use subject to restrictions set in
              these Terms and Conditions.
            </p>
            <p className="mb-2 font-bold text-ink">You must not:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Republish material from Maplecode</li>
              <li>Sell, rent, or sub-license material from Maplecode</li>
              <li>Reproduce, duplicate, or copy material from Maplecode</li>
              <li>Redistribute content from Maplecode</li>
            </ul>
            <p className="leading-relaxed text-ink-soft">This Agreement shall begin on the date hereof.</p>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-4 text-lg font-bold text-ink">Hyperlinking to Our Content</h4>
            <p className="mb-2 font-bold text-ink-soft">
              ~ The following organizations may link to our Website without prior written approval:
            </p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Government agencies</li>
              <li>Search engines</li>
              <li>News organizations</li>
              <li>Online directory distributors (in the same manner as they hyperlink to other listed businesses)</li>
            </ul>
            <p className="mb-2 font-bold text-ink-soft">
              ~ These organizations may link to our home page or other website information so long as the link:
            </p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Is not deceptive;</li>
              <li>Does not falsely imply sponsorship, endorsement, or approval of the linking party and its products or services; and</li>
              <li>Fits within the context of the linking party&rsquo;s site.</li>
            </ul>
            <p className="mb-2 font-bold text-ink-soft">~ We may consider and approve other link requests from:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Commonly known business or consumer information sources</li>
              <li>Community websites</li>
              <li>Non-profit organizations and associations</li>
              <li>Online directory distributors</li>
              <li>Internet portals</li>
              <li>Accounting, legal, and consulting firms</li>
              <li>Educational institutions and trade associations</li>
            </ul>
            <p className="mb-2 font-bold text-ink-soft">~ Approved organizations may hyperlink to our website using:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Our corporate name;</li>
              <li>The uniform resource locator (URL); or</li>
              <li>Any other appropriate description of our Website.</li>
            </ul>
            <p className="font-bold text-ink">
              No use of Maplecode&rsquo;s logo or other artwork will be allowed for linking without a trademark license agreement.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-4 text-lg font-bold text-ink">iFrames</h4>
            <p className="leading-relaxed text-ink-soft">
              Without prior approval and written permission, you may not create frames around our
              Webpages that alter our Website&rsquo;s visual presentation or appearance.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-2 text-lg font-bold text-ink">Content Liability</h4>
            <p className="mb-2 leading-relaxed text-ink-soft">
              We shall not be held responsible for any content appearing on your website. You agree
              to defend and protect us against all claims arising from your website.
            </p>
            <p className="mb-2 font-bold text-ink">No link(s) should appear on any website that:</p>
            <ul className="list-disc space-y-1 pl-6 text-ink-soft">
              <li>May be interpreted as libelous, obscene, or criminal;</li>
              <li>Infringes, otherwise violates, or advocates the infringement of any third-party rights.</li>
            </ul>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-2 text-lg font-bold text-ink">Reservation of Rights</h4>
            <p className="mb-2 leading-relaxed text-ink-soft">
              We reserve the right to request the removal of all links or any particular link to our
              Website at any time. You agree to immediately remove all links upon request.
            </p>
            <p className="leading-relaxed text-ink-soft">
              We also reserve the right to amend these terms and conditions and our linking policy
              at any time. By continuing to link to our Website, you agree to be bound by and
              follow these linking terms and conditions.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-2 text-lg font-bold text-ink">Removal of Links from Our Website</h4>
            <p className="mb-2 leading-relaxed text-ink-soft">
              If you find any link on our Website offensive for any reason, you are free to contact
              and inform us at any time. We will consider requests to remove links, but we are not
              obligated to do so or respond directly.
            </p>
            <p className="leading-relaxed text-ink-soft">
              We do not guarantee that the information on this Website is correct, complete, or up
              to date. We do not warrant that the Website will remain available or that the material
              will always be current.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-2 text-lg font-bold text-ink">Disclaimer</h4>
            <p className="mb-2 leading-relaxed text-ink-soft">
              To the maximum extent permitted by applicable law, we exclude all representations,
              warranties, and conditions relating to our Website and its use.
            </p>
            <p className="mb-2 font-bold text-ink">Nothing in this disclaimer will:</p>
            <ul className="mb-3 list-disc space-y-1 pl-6 text-ink-soft">
              <li>Limit or exclude our or your liability for fraud or fraudulent misrepresentation;</li>
              <li>Modify any of our or your liabilities in ways not permitted under applicable law; or</li>
              <li>Exclude any of our or your liabilities that may not be excluded under applicable law.</li>
            </ul>
            <p className="mb-2 font-bold text-ink-soft">
              The limitations and prohibitions of liability set forth in this section and elsewhere in this disclaimer:
            </p>
            <ol className="mb-3 list-decimal space-y-1 pl-6 text-ink-soft">
              <li>Are subject to the preceding paragraph; and</li>
              <li>Govern all liabilities arising under this disclaimer, including liabilities in contract, tort, or breach of statutory duty.</li>
            </ol>
            <p className="font-bold text-ink">
              As long as the Website and the information and services on the Website are provided
              free of charge, we will not be liable for any loss or damage of any kind.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-4 text-lg font-bold text-ink">Governing Law</h4>
            {/*
              TODO (legal): governing law and venue must be set by Maplecode's counsel.
              The inherited text named a jurisdiction Maplecode has no presence in.
              Do not publish this page until the clause below is completed.
            */}
            <p className="leading-relaxed text-ink-soft">
              These Terms and Conditions are governed by and construed in accordance with the laws
              of the jurisdiction in which Maplecode is established, and you submit to the
              non-exclusive jurisdiction of its competent courts for the resolution of any disputes.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <h4 className="mb-2 text-lg font-bold text-ink">Contact Us</h4>
            <p className="mb-4 font-bold text-ink-soft">
              If you have any questions or concerns about these Terms and Conditions, please contact us:
            </p>
            <div className="space-y-2 text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <span>📧</span>
                <span className="font-semibold text-ink">Email:</span>
                <a href="mailto:info@maplecode.com" className="text-accent underline underline-offset-2">
                  info@maplecode.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span>🌐</span>
                <span className="font-semibold text-ink">Website:</span>
                <a href="https://www.maplecode.com" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
                  https://www.maplecode.com/
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
