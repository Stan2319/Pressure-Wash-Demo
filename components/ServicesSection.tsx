"use client";

import { motion } from "framer-motion";
import { services } from "@/config/site";

// Icons keyed by service ID - visual/UI code stays in the component,
// copyable content stays in config/site.ts
const SERVICE_ICONS: Record<string, React.ReactNode> = {
  driveway: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <rect x="8" y="20" width="32" height="20" rx="2" fill="#2D7DD2" opacity="0.2" />
      <rect x="8" y="20" width="32" height="20" rx="2" stroke="#2D7DD2" strokeWidth="2" />
      <path d="M16 20V36M24 20V36M32 20V36" stroke="#2D7DD2" strokeWidth="1.5" strokeDasharray="3 2" />
      <path d="M14 8l-4 12h28l-4-12" fill="#2D7DD2" opacity="0.15" stroke="#2D7DD2" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="24" cy="10" r="3" fill="#2D7DD2" opacity="0.6" />
      <path d="M22 7l2-4 2 4" stroke="#2D7DD2" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  "house-exterior": (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <path d="M8 24L24 8l16 16" fill="#2D7DD2" opacity="0.15" stroke="#2D7DD2" strokeWidth="2" strokeLinejoin="round" />
      <rect x="10" y="24" width="28" height="16" rx="1" fill="#2D7DD2" opacity="0.1" stroke="#2D7DD2" strokeWidth="2" />
      <rect x="20" y="32" width="8" height="8" rx="1" fill="#2D7DD2" opacity="0.3" />
      <path d="M12 30h6M12 34h6M30 30h6M30 34h6" stroke="#2D7DD2" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  roof: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <path d="M6 24L24 6l18 18" fill="#2D7DD2" opacity="0.15" stroke="#2D7DD2" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 24h28" stroke="#2D7DD2" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 28l2-4M18 28l2-4M24 28l2-4M30 28l2-4M36 28l2-4" stroke="#2D7DD2" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <circle cx="38" cy="14" r="2" fill="#4A94E8" />
      <path d="M38 10v2M38 18v2M34 14h2M40 14h2" stroke="#4A94E8" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  deck: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
      <rect x="6" y="16" width="36" height="24" rx="2" fill="#2D7DD2" opacity="0.1" stroke="#2D7DD2" strokeWidth="2" />
      <path d="M14 16V40M22 16V40M30 16V40M38 16V40" stroke="#2D7DD2" strokeWidth="1.5" opacity="0.4" />
      <rect x="10" y="8" width="28" height="8" rx="1" fill="#2D7DD2" opacity="0.2" stroke="#2D7DD2" strokeWidth="2" />
      <path d="M30 28c2-2 4-1 4-4" stroke="#4A94E8" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="34" cy="24" r="1.5" fill="#4A94E8" />
    </svg>
  ),
};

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

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-[#F3F4F6] py-24 lg:py-32 overflow-hidden">
      {/* Subtle top edge */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: "linear-gradient(90deg, transparent, #2D7DD2, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-condensed font-semibold text-xs tracking-[0.35em] text-[#2D7DD2] uppercase block mb-3">
            What We Do
          </span>
          <h2 className="font-condensed font-black text-[clamp(2.5rem,6vw,4.5rem)] text-[#0A1628] uppercase tracking-tight leading-none">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-[#2D7DD2] mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{
                y: -8,
                boxShadow:
                  "0 24px 60px rgba(10, 22, 40, 0.18), 0 0 0 1px rgba(45, 125, 210, 0.2)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="relative bg-white rounded-2xl p-7 cursor-default"
              style={{ boxShadow: "0 4px 24px rgba(10, 22, 40, 0.08)" }}
            >
              {service.highlight && (
                <div className="absolute -top-3 left-6">
                  <span className="font-condensed font-bold text-[0.65rem] tracking-[0.2em] bg-[#2D7DD2] text-white uppercase px-3 py-1 rounded-full">
                    {service.highlight}
                  </span>
                </div>
              )}

              <div className="mb-5">{SERVICE_ICONS[service.id]}</div>

              <h3 className="font-condensed font-bold text-[1.35rem] text-[#0A1628] uppercase tracking-wide leading-tight mb-3">
                {service.title}
              </h3>
              <p className="font-body text-sm text-[#4B5563] leading-relaxed">
                {service.desc}
              </p>

              <div className="mt-6 pt-5 border-t border-[#F3F4F6]">
                <a
                  href="#contact"
                  className="font-condensed font-semibold text-sm tracking-[0.15em] text-[#2D7DD2] uppercase inline-flex items-center gap-1.5 hover:gap-3 transition-all duration-200"
                >
                  Get a Quote
                  <svg
                    className="w-3.5 h-3.5"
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
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
