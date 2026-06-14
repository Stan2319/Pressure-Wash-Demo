"use client";

import { motion } from "framer-motion";
import { pricingTiers } from "@/config/site";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function PricingSection() {
  return (
    <section id="pricing" className="relative bg-[#F3F4F6] py-24 lg:py-32 overflow-hidden">
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #2D7DD2 50%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-condensed font-semibold text-xs tracking-[0.35em] text-[#2D7DD2] uppercase block mb-3">
            Transparent Pricing
          </span>
          <h2 className="font-condensed font-black text-[clamp(2.5rem,6vw,4.5rem)] text-[#0A1628] uppercase tracking-tight leading-none">
            Simple, Flat Rates
          </h2>
          <p className="font-body text-[#6B7280] text-sm max-w-md mx-auto mt-4">
            No hidden fees. No surprises. What you see is what you pay.
          </p>
          <div className="w-16 h-1 bg-[#2D7DD2] mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {pricingTiers.map((tier) => (
            <motion.div
              key={tier.name}
              variants={cardVariants}
              whileHover={
                !tier.highlighted
                  ? {
                      y: -6,
                      boxShadow:
                        "0 20px 50px rgba(10, 22, 40, 0.16), 0 0 0 1px rgba(45, 125, 210, 0.15)",
                    }
                  : {}
              }
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className={`relative flex flex-col rounded-2xl overflow-visible ${
                tier.highlighted
                  ? "bg-[#0A1628] text-white"
                  : "bg-white text-[#0A1628]"
              }`}
              style={
                tier.highlighted
                  ? {
                      boxShadow:
                        "0 0 0 2px #2D7DD2, 0 32px 80px rgba(10, 22, 40, 0.35)",
                      transform: "translateY(-8px)",
                    }
                  : { boxShadow: "0 4px 24px rgba(10, 22, 40, 0.08)" }
              }
            >
              {/* Badge */}
              {tier.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span
                    className={`font-condensed font-bold text-[0.7rem] tracking-[0.18em] uppercase px-4 py-1.5 rounded-full ${
                      tier.highlighted
                        ? "bg-[#2D7DD2] text-white"
                        : "bg-[#0A1628] text-white"
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className="p-8 flex flex-col flex-1">
                {/* Tier name */}
                <h3
                  className={`font-condensed font-black text-2xl uppercase tracking-wide mb-1 ${
                    tier.highlighted ? "text-white" : "text-[#0A1628]"
                  }`}
                >
                  {tier.name}
                </h3>
                <p
                  className={`font-body text-xs mb-6 ${
                    tier.highlighted ? "text-white/55" : "text-[#9CA3AF]"
                  }`}
                >
                  {tier.tagline}
                </p>

                {/* Price */}
                <div className="flex items-end gap-1 mb-8">
                  <span
                    className={`font-condensed font-black text-[clamp(3rem,7vw,4.5rem)] leading-none ${
                      tier.highlighted ? "text-white" : "text-[#0A1628]"
                    }`}
                  >
                    ${tier.price}
                  </span>
                  <span
                    className={`font-body text-sm mb-2 ${
                      tier.highlighted ? "text-white/45" : "text-[#9CA3AF]"
                    }`}
                  >
                    starting
                  </span>
                </div>

                {/* Divider */}
                <div
                  className={`h-px mb-6 ${
                    tier.highlighted ? "bg-white/10" : "bg-[#F3F4F6]"
                  }`}
                />

                {/* Features */}
                <ul className="space-y-3 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <svg
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          tier.highlighted ? "text-[#4A94E8]" : "text-[#2D7DD2]"
                        }`}
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.15" />
                        <path
                          d="M5 8l2.5 2.5L11 5.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span
                        className={`font-body text-sm leading-snug ${
                          tier.highlighted ? "text-white/75" : "text-[#4B5563]"
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`mt-8 font-condensed font-bold text-sm tracking-[0.18em] uppercase px-6 py-4 rounded-xl text-center transition-all inline-block ${
                    tier.highlighted
                      ? "shimmer-btn text-white hover:scale-105 active:scale-95"
                      : "bg-[#F3F4F6] text-[#0A1628] hover:bg-[#2D7DD2] hover:text-white"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Fine print */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center font-body text-xs text-[#9CA3AF] mt-10"
        >
          Prices vary by property size and condition. Final quote provided after
          free on-site assessment. We serve all of Tampa Bay.
        </motion.p>
      </div>
    </section>
  );
}
