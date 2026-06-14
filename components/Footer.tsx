export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#060E1A] border-t border-white/8 overflow-hidden">
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #2D7DD2 50%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#2D7DD2] rounded-xl flex items-center justify-center flex-shrink-0">
                <svg width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
                  <path d="M10 1C10 1 2 8.5 2 14a8 8 0 0016 0C18 8.5 10 1 10 1z" fill="white" />
                  <path d="M10 9C10 9 6 12.5 6 15a4 4 0 008 0C14 12.5 10 9 10 9z" fill="rgba(255,255,255,0.28)" />
                </svg>
              </div>
              <div>
                <div className="font-condensed font-black text-xl text-white tracking-widest uppercase leading-none">
                  ClearCut
                </div>
                <div className="font-condensed font-semibold text-[0.6rem] text-[#4A94E8] tracking-[0.3em] uppercase mt-0.5">
                  Pressure Washing
                </div>
              </div>
            </div>
            <p className="font-body text-sm text-white/45 leading-relaxed max-w-xs">
              Tampa Bay&apos;s most trusted pressure washing company. Serving
              residential and commercial clients since 2014.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              {["facebook", "instagram", "google"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  aria-label={`ClearCut on ${platform}`}
                  className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white/40 hover:border-[#2D7DD2]/60 hover:text-[#4A94E8] hover:bg-[#2D7DD2]/10 transition-all duration-200"
                >
                  {platform === "facebook" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                    </svg>
                  )}
                  {platform === "instagram" && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                    </svg>
                  )}
                  {platform === "google" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-condensed font-bold text-sm tracking-[0.2em] text-white/80 uppercase mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {[
                "Driveway Cleaning",
                "House Exterior",
                "Roof Soft Wash",
                "Deck & Patio",
                "Commercial Washing",
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="font-body text-sm text-white/40 hover:text-white/80 transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Contact */}
          <div>
            <h3 className="font-condensed font-bold text-sm tracking-[0.2em] text-white/80 uppercase mb-5">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="font-body text-sm text-white/40">
                <span className="text-white/60">Phone:</span>{" "}
                (813) 555-0192
              </li>
              <li className="font-body text-sm text-white/40">
                <span className="text-white/60">Email:</span>{" "}
                hello@clearcutpws.com
              </li>
              <li className="font-body text-sm text-white/40">
                <span className="text-white/60">Area:</span>{" "}
                Tampa Bay, FL
              </li>
              <li className="font-body text-sm text-white/40">
                <span className="text-white/60">Hours:</span>{" "}
                Mon–Sat, 7am–6pm
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/25">
            © {currentYear} ClearCut Pressure Washing LLC · Tampa, FL. All
            rights reserved.
          </p>
          <div className="flex gap-5">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Sitemap", href: "/sitemap.xml" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-body text-xs text-white/25 hover:text-white/60 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
