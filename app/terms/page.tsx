import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Terms of Service | ${siteConfig.name}`,
  description: `Terms and conditions governing the use of ${siteConfig.name} services in the ${siteConfig.address.city} area.`,
  alternates: { canonical: `${siteConfig.url}/terms` },
};

const SECTIONS = [
  "Acceptance of Terms",
  "Services",
  "Quotes & Pricing",
  "Scheduling & Cancellation",
  "Property Access & Preparation",
  "Limitation of Liability",
  "Payment Terms",
  "Satisfaction Guarantee",
  "Intellectual Property",
  "Governing Law",
  "Contact Us",
];

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Page banner ── */}
        <div
          className="relative bg-[#0A1628] pt-36 pb-20 overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 20% 10%, rgba(45,125,210,0.18) 0%, transparent 65%), #0A1628",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(45,125,210,0.22) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <a
              href="/"
              className="inline-flex items-center gap-2 font-condensed font-semibold text-xs tracking-[0.2em] text-[#4A94E8] uppercase mb-6 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </a>
            <h1 className="font-condensed font-black text-[clamp(3rem,8vw,5.5rem)] text-white uppercase tracking-tight leading-none">
              Terms of
              <br />
              <span className="text-[#2D7DD2]">Service</span>
            </h1>
            <p className="font-body text-white/50 text-sm mt-5">
              Last updated: June 14, 2026
            </p>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-16 items-start">

              {/* Sidebar TOC */}
              <aside className="hidden lg:block sticky top-24">
                <p className="font-condensed font-bold text-xs tracking-[0.25em] text-[#9CA3AF] uppercase mb-4">
                  Contents
                </p>
                <nav className="space-y-1">
                  {SECTIONS.map((section) => (
                    <a
                      key={section}
                      href={`#${slugify(section)}`}
                      className="block font-body text-sm text-[#6B7280] hover:text-[#2D7DD2] py-1 border-l-2 border-transparent hover:border-[#2D7DD2] pl-3 transition-all duration-150"
                    >
                      {section}
                    </a>
                  ))}
                </nav>
              </aside>

              {/* Main content */}
              <article className="prose prose-slate max-w-none">

                {/* Intro */}
                <p className="font-body text-[#374151] leading-relaxed mb-10 text-base">
                  These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the
                  ClearCut Pressure Washing LLC website and services. By
                  requesting a quote, scheduling a service, or using our
                  website, you agree to be bound by these Terms. Please read
                  them carefully before proceeding.
                </p>

                {/* Section 1 */}
                <section id={slugify("Acceptance of Terms")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    1. Acceptance of Terms
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    By accessing or using ClearCut Pressure Washing services,
                    you confirm that you are at least 18 years of age, have the
                    legal authority to enter into this agreement, and agree to
                    comply with and be bound by these Terms. If you are
                    scheduling services on behalf of a property you do not own,
                    you represent that you have obtained the necessary
                    authorization from the property owner.
                  </p>
                </section>

                {/* Section 2 */}
                <section id={slugify("Services")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    2. Services
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    ClearCut Pressure Washing provides residential and commercial
                    exterior cleaning services including, but not limited to:
                  </p>
                  <ul className="space-y-2 mb-4">
                    {[
                      "Driveway and concrete surface pressure washing",
                      "House and building exterior soft washing",
                      "Roof soft washing and algae treatment",
                      "Deck, patio, and fence cleaning",
                      "Walkway, pool deck, and parking area cleaning",
                    ].map((item) => (
                      <li key={item} className="flex gap-3 items-start font-body text-[#4B5563] text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2D7DD2] flex-shrink-0 mt-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    We reserve the right to decline or discontinue any service
                    that we determine poses a safety risk to our technicians or
                    would cause damage to your property.
                  </p>
                </section>

                {/* Section 3 */}
                <section id={slugify("Quotes & Pricing")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    3. Quotes & Pricing
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    Prices listed on our website are starting rates and may vary
                    based on property size, surface condition, accessibility, and
                    scope of work. A finalized quote will be provided before any
                    work begins. Quotes are valid for 30 days from the date of
                    issue.
                  </p>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    Additional charges may apply for: severely stained or
                    neglected surfaces requiring extended treatment, areas not
                    included in the original quote, or services added on the day
                    of the job. We will always obtain your approval before
                    performing any out-of-scope work.
                  </p>
                </section>

                {/* Section 4 */}
                <section id={slugify("Scheduling & Cancellation")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    4. Scheduling & Cancellation
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    <strong className="text-[#0A1628]">Customer cancellations:</strong> We
                    request at least 24 hours&apos; notice for cancellations or
                    rescheduling. Cancellations made with less than 24 hours&apos;
                    notice may be subject to a $50 scheduling fee.
                  </p>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    <strong className="text-[#0A1628]">Weather delays:</strong> Florida
                    weather can be unpredictable. We reserve the right to
                    reschedule jobs due to rain, lightning, or other unsafe
                    weather conditions at no charge to you. We will contact you
                    as soon as possible to arrange an alternative time.
                  </p>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    <strong className="text-[#0A1628]">Our cancellations:</strong> In the
                    rare event we must cancel a confirmed appointment, we will
                    notify you promptly and schedule a replacement appointment
                    at your earliest convenience, with priority scheduling.
                  </p>
                </section>

                {/* Section 5 */}
                <section id={slugify("Property Access & Preparation")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    5. Property Access & Preparation
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    You agree to provide our technicians safe and reasonable
                    access to your property on the scheduled service date.
                    To ensure the best results, we ask that you:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Remove or secure outdoor furniture, vehicles, and valuables from the work area",
                      "Close all windows and doors prior to the start of service",
                      "Ensure access to a water spigot with adequate water pressure",
                      "Secure pets indoors during the service",
                      "Inform us of any known pre-existing damage to surfaces",
                    ].map((item) => (
                      <li key={item} className="flex gap-3 items-start font-body text-[#4B5563] text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2D7DD2] flex-shrink-0 mt-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="font-body text-[#4B5563] leading-relaxed mt-4">
                    ClearCut is not responsible for damage to items left in the
                    work area or for issues arising from pre-existing conditions
                    not disclosed prior to service.
                  </p>
                </section>

                {/* Section 6 */}
                <section id={slugify("Limitation of Liability")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    6. Limitation of Liability
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    ClearCut Pressure Washing carries $2,000,000 in general
                    liability insurance. In the event of damage caused directly
                    by our negligence, we will work with you to resolve the
                    claim through our insurance provider.
                  </p>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    To the fullest extent permitted by law, our total liability
                    to you for any claim arising from our services shall not
                    exceed the amount paid for the specific service that gave
                    rise to the claim.
                  </p>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    We are not liable for: pre-existing damage or deterioration;
                    damage resulting from improperly installed or maintained
                    surfaces; mold or algae regrowth after completion of
                    service; or any indirect, consequential, or incidental damages.
                  </p>
                </section>

                {/* Section 7 */}
                <section id={slugify("Payment Terms")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    7. Payment Terms
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    Payment is due upon completion of service unless otherwise
                    agreed in writing. We accept cash, check, and major credit
                    cards. For commercial accounts, net-30 payment terms may be
                    available upon approval.
                  </p>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    Invoices not paid within 30 days of the due date are subject
                    to a 1.5% monthly late fee. In the event of non-payment, you
                    agree to be responsible for all reasonable costs of
                    collection, including attorney&apos;s fees.
                  </p>
                </section>

                {/* Section 8 */}
                <section id={slugify("Satisfaction Guarantee")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    8. Satisfaction Guarantee
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    We stand behind our work 100%. If you are not satisfied with
                    the results of our service, contact us within 48 hours of
                    job completion and we will return to address the issue at no
                    additional charge.
                  </p>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    This guarantee applies to the specific areas serviced and
                    does not cover: natural weathering or re-contamination after
                    service, areas outside the agreed scope of work, or
                    conditions that were disclosed as limitations before the job
                    began (e.g., permanent staining, surface damage).
                  </p>
                </section>

                {/* Section 9 */}
                <section id={slugify("Intellectual Property")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    9. Intellectual Property
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    All content on this website - including text, graphics,
                    logos, and images - is the property of ClearCut Pressure
                    Washing LLC and is protected by applicable intellectual
                    property laws. You may not reproduce, distribute, or create
                    derivative works from our content without express written
                    permission.
                  </p>
                </section>

                {/* Section 10 */}
                <section id={slugify("Governing Law")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    10. Governing Law
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    These Terms are governed by the laws of the State of Florida,
                    without regard to conflict of law principles. Any dispute
                    arising from these Terms or our services shall be resolved in
                    the state or federal courts located in Hillsborough County,
                    Florida, and both parties consent to the personal jurisdiction
                    of those courts.
                  </p>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    We encourage you to contact us first to resolve any dispute
                    informally before pursuing formal legal action.
                  </p>
                </section>

                {/* Section 11 */}
                <section id={slugify("Contact Us")} className="mb-2 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    11. Contact Us
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-6">
                    If you have questions about these Terms, please contact us:
                  </p>
                  <div
                    className="rounded-2xl p-6 border border-[#E5E7EB]"
                    style={{ background: "#F9FAFB" }}
                  >
                    <p className="font-condensed font-black text-lg text-[#0A1628] uppercase tracking-wide mb-3">
                      ClearCut Pressure Washing LLC
                    </p>
                    <div className="space-y-1.5 font-body text-sm text-[#4B5563]">
                      <p>Tampa, Florida</p>
                      <p>
                        Email:{" "}
                        <span className="text-[#2D7DD2] font-medium">
                          hello@clearcutpws.com
                        </span>
                      </p>
                      <p>Phone: (813) 555-0192</p>
                    </div>
                  </div>
                </section>

              </article>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
