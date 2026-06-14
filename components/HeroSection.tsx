"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { heroStats, siteConfig } from "@/config/site";

/* ── Animated counter ── */
function Counter({
  end,
  suffix,
  label,
}: {
  end: number;
  suffix: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, end]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-condensed font-black text-3xl lg:text-4xl xl:text-5xl text-white tabular-nums">
        {count}
        {suffix}
      </div>
      <div className="font-body text-[0.65rem] sm:text-xs text-white/45 uppercase tracking-[0.2em] mt-1">
        {label}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const headlineVariants = {
    hidden: { y: "105%", opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.3 + i * 0.14,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden bg-[#0A1628]"
    >
      {/* ── Background layers ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Blue radial glow - upper right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 85% 5%, rgba(45,125,210,0.22) 0%, transparent 65%)",
          }}
        />
        {/* Secondary glow - lower left */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 40% 35% at 5% 85%, rgba(45,125,210,0.1) 0%, transparent 65%)",
          }}
        />

        {/* Concentric circle rings */}
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full border border-[#2D7DD2]/12" />
        <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full border border-[#2D7DD2]/10" />
        <div className="absolute top-10 right-10 w-[300px] h-[300px] rounded-full border border-[#2D7DD2]/08" />

        {/* Diagonal accent slab */}
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-[0.055]"
          style={{
            background: "linear-gradient(135deg, transparent 0%, #2D7DD2 100%)",
            clipPath: "polygon(55% 0%, 100% 0%, 100% 100%, 20% 100%)",
          }}
        />

        {/* Dot grid */}
        <div className="absolute inset-0 dot-grid-bg opacity-60" />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0A1628] to-transparent" />
      </div>

      {/* ── Main content ── */}
      <div className="relative flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-16">
        <div className="max-w-5xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex items-center gap-2.5 bg-[#2D7DD2]/12 border border-[#2D7DD2]/30 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#4A94E8] animate-pulse" />
            <span className="font-condensed font-semibold text-xs text-[#4A94E8] tracking-[0.25em] uppercase">
              Tampa, FL · Licensed &amp; Insured · Since 2014
            </span>
          </motion.div>

          {/* Headline - three lines with staggered reveal */}
          <div className="space-y-0">
            {["WE MAKE", "TAMPA", "SHINE."].map((line, i) => (
              <div key={line} className="overflow-hidden leading-none">
                <motion.div
                  custom={i}
                  variants={headlineVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {line === "TAMPA" ? (
                    <span
                      className="font-condensed font-black text-[clamp(5rem,14vw,12rem)] uppercase tracking-tight block"
                      style={{
                        WebkitTextStroke: "2px #2D7DD2",
                        color: "transparent",
                      }}
                    >
                      {line}
                    </span>
                  ) : line === "SHINE." ? (
                    <span className="font-condensed font-black text-[clamp(5rem,14vw,12rem)] uppercase tracking-tight text-[#2D7DD2] block">
                      {line}
                    </span>
                  ) : (
                    <span className="font-condensed font-black text-[clamp(5rem,14vw,12rem)] uppercase tracking-tight text-white block">
                      {line}
                    </span>
                  )}
                </motion.div>
              </div>
            ))}
          </div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="font-body text-base sm:text-lg text-white/55 max-w-lg mt-7 leading-relaxed"
          >
            {siteConfig.description}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="flex flex-col sm:flex-row gap-4 mt-9"
          >
            <a
              href="#contact"
              className="shimmer-btn font-condensed font-bold text-base tracking-[0.18em] text-white uppercase px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform"
            >
              Get a Free Quote
              <svg
                className="w-4 h-4 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
            <a
              href="#before-after"
              className="font-condensed font-bold text-base tracking-[0.18em] text-white/75 uppercase px-8 py-4 rounded-xl border border-white/20 inline-flex items-center justify-center gap-2 hover:bg-white/5 hover:border-white/40 hover:text-white transition-all"
            >
              See Our Work
            </a>
          </motion.div>
        </div>
      </div>

      {/* ── Stats bar - data from config/site.ts ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.25 }}
        className="relative border-t border-white/10 bg-white/[0.025]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {heroStats.map((stat) => (
              <div key={stat.label} className="py-7 px-4 sm:px-8">
                {stat.isStatic ? (
                  <div className="text-center">
                    <div className="font-condensed font-black text-3xl lg:text-4xl xl:text-5xl text-white">
                      {stat.end}{stat.suffix}
                    </div>
                    <div className="font-body text-[0.65rem] sm:text-xs text-white/45 uppercase tracking-[0.2em] mt-1">
                      {stat.label}
                    </div>
                  </div>
                ) : (
                  <Counter end={stat.end} suffix={stat.suffix} label={stat.label} />
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
