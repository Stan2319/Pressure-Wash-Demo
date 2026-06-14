import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.name}`,
  description: `Learn how ${siteConfig.name} collects, uses, and protects your personal information.`,
  alternates: { canonical: `${siteConfig.url}/privacy` },
};

const SECTIONS = [
  "Information We Collect",
  "How We Use Your Information",
  "Information Sharing",
  "Cookies & Tracking",
  "Data Retention",
  "Your Rights",
  "Security",
  "Changes to This Policy",
  "Contact Us",
];

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Page banner ── */}
        <div
          className="relative bg-[#0A1628] pt-36 pb-20 overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 80% 10%, rgba(45,125,210,0.18) 0%, transparent 65%), #0A1628",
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
              Privacy
              <br />
              <span className="text-[#2D7DD2]">Policy</span>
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
                  ClearCut Pressure Washing LLC (&ldquo;ClearCut,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is
                  committed to protecting your privacy. This Privacy Policy
                  explains how we collect, use, disclose, and safeguard your
                  information when you visit our website or use our services.
                  Please read this policy carefully. If you disagree with its
                  terms, please discontinue use of our site.
                </p>

                {/* Section 1 */}
                <section id={slugify("Information We Collect")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    1. Information We Collect
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    We collect information you voluntarily provide when you
                    request a quote, contact us, or use our services:
                  </p>
                  <ul className="space-y-2 mb-4">
                    {[
                      "Full name",
                      "Phone number",
                      "Email address",
                      "Service address and property information",
                      "Service preferences and special requests",
                      "Payment information (processed securely by third-party processors - we do not store card numbers)",
                    ].map((item) => (
                      <li key={item} className="flex gap-3 items-start font-body text-[#4B5563] text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2D7DD2] flex-shrink-0 mt-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    We may also automatically collect certain technical
                    information when you visit our website, including your IP
                    address, browser type, referring URLs, and pages viewed.
                  </p>
                </section>

                {/* Section 2 */}
                <section id={slugify("How We Use Your Information")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    2. How We Use Your Information
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    We use the information we collect to:
                  </p>
                  <ul className="space-y-2 mb-4">
                    {[
                      "Provide, schedule, and complete pressure washing services",
                      "Send you quotes, confirmations, and service reminders",
                      "Respond to your inquiries and customer service requests",
                      "Process payments and send invoices",
                      "Improve our website and services",
                      "Send promotional communications (only with your consent - you may opt out at any time)",
                      "Comply with legal obligations",
                    ].map((item) => (
                      <li key={item} className="flex gap-3 items-start font-body text-[#4B5563] text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2D7DD2] flex-shrink-0 mt-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Section 3 */}
                <section id={slugify("Information Sharing")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    3. Information Sharing
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    <strong className="text-[#0A1628]">We do not sell, rent, or trade your personal information</strong> to
                    third parties for their marketing purposes. We may share
                    your information only in the following limited circumstances:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Service providers: Trusted vendors who assist us in operating our website and conducting our business (e.g., payment processors, scheduling software, email platforms) - all are bound by confidentiality obligations.",
                      "Legal compliance: When required by law, court order, or governmental authority.",
                      "Business transfers: In the event of a merger, acquisition, or sale of company assets, your information may be transferred - you will be notified via email or prominent notice on our site.",
                      "Protection of rights: To protect the rights, property, or safety of ClearCut, our customers, or others.",
                    ].map((item) => (
                      <li key={item} className="flex gap-3 items-start font-body text-[#4B5563] text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2D7DD2] flex-shrink-0 mt-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Section 4 */}
                <section id={slugify("Cookies & Tracking")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    4. Cookies & Tracking
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    We use minimal cookies strictly necessary for website
                    functionality. We may also use analytics cookies (such as
                    Google Analytics) to understand how visitors interact with
                    our site. These analytics tools collect aggregated, anonymous
                    data and do not identify you personally.
                  </p>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    You can control cookies through your browser settings.
                    Disabling cookies may affect some features of our website.
                    To opt out of Google Analytics tracking, visit{" "}
                    <span className="text-[#2D7DD2]">tools.google.com/dlpage/gaoptout</span>.
                  </p>
                </section>

                {/* Section 5 */}
                <section id={slugify("Data Retention")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    5. Data Retention
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    We retain your personal information for as long as necessary
                    to provide our services and fulfill the purposes outlined in
                    this policy, unless a longer retention period is required by
                    law. Customer records are typically retained for 5 years for
                    tax and accounting purposes. You may request deletion of
                    your data at any time (see Your Rights below).
                  </p>
                </section>

                {/* Section 6 */}
                <section id={slugify("Your Rights")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    6. Your Rights
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-4">
                    Depending on your location, you may have the following
                    rights regarding your personal information:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Access: Request a copy of the personal information we hold about you.",
                      "Correction: Request correction of inaccurate or incomplete data.",
                      "Deletion: Request deletion of your personal information, subject to legal retention requirements.",
                      "Opt-out: Unsubscribe from marketing communications at any time by clicking the unsubscribe link in any email or contacting us directly.",
                      "Portability: Request a portable copy of your data in a machine-readable format.",
                    ].map((item) => (
                      <li key={item} className="flex gap-3 items-start font-body text-[#4B5563] text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2D7DD2] flex-shrink-0 mt-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="font-body text-[#4B5563] leading-relaxed mt-4">
                    To exercise any of these rights, contact us at{" "}
                    <span className="text-[#2D7DD2] font-medium">hello@clearcutpws.com</span>.
                    We will respond within 30 days.
                  </p>
                </section>

                {/* Section 7 */}
                <section id={slugify("Security")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    7. Security
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    We use commercially reasonable technical and organizational
                    measures to protect your personal information against
                    unauthorized access, alteration, disclosure, or destruction.
                    However, no method of transmission over the internet or
                    method of electronic storage is 100% secure. While we strive
                    to protect your information, we cannot guarantee absolute
                    security.
                  </p>
                </section>

                {/* Section 8 */}
                <section id={slugify("Changes to This Policy")} className="mb-10 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    8. Changes to This Policy
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed">
                    We may update this Privacy Policy from time to time. When we
                    make changes, we will update the &ldquo;Last Updated&rdquo; date at the
                    top of this page. We encourage you to review this policy
                    periodically. Continued use of our services after changes
                    are posted constitutes your acceptance of the updated policy.
                  </p>
                </section>

                {/* Section 9 */}
                <section id={slugify("Contact Us")} className="mb-2 scroll-mt-28">
                  <h2 className="font-condensed font-black text-[1.6rem] text-[#0A1628] uppercase tracking-tight mb-4 pb-3 border-b border-[#F3F4F6]">
                    9. Contact Us
                  </h2>
                  <p className="font-body text-[#4B5563] leading-relaxed mb-6">
                    If you have questions or concerns about this Privacy Policy
                    or our privacy practices, please contact us:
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
