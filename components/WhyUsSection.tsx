"use client";

import { motion } from "framer-motion";

const TRUST_POINTS = [
  {
    title: "Fully Insured",
    desc: "$2M liability coverage on every job. Your property is always protected.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
        <path d="M24 4L8 12v14c0 10 7 18 16 20 9-2 16-10 16-20V12L24 4z" fill="#2D7DD2" opacity="0.15" stroke="#2D7DD2" strokeWidth="2" strokeLinejoin="round" />
        <path d="M16 24l5 5 11-11" stroke="#2D7DD2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Local Tampa Pros",
    desc: "Homegrown team that knows Florida's climate, algae season, and storm buildup challenges.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="20" r="8" fill="#2D7DD2" opacity="0.15" stroke="#2D7DD2" strokeWidth="2" />
        <path d="M24 12a8 8 0 018 8c0 6-8 18-8 18S16 26 16 20a8 8 0 018-8z" stroke="#2D7DD2" strokeWidth="2" />
        <circle cx="24" cy="20" r="3" fill="#2D7DD2" />
      </svg>
    ),
  },
  {
    title: "Same-Day Response",
    desc: "Quote within 2 hours. Jobs scheduled as fast as 24 hours from your first call.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill="#2D7DD2" opacity="0.12" stroke="#2D7DD2" strokeWidth="2" />
        <path d="M24 14v10l6 4" stroke="#2D7DD2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "100% Guaranteed",
    desc: "Not satisfied with the results? We'll come back and make it right - no questions asked.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
        <path d="M24 6l4.5 9 10 1.5-7.25 7 1.75 10L24 29l-9 4.5 1.75-10L9.5 16.5 19.5 15z" fill="#2D7DD2" opacity="0.15" stroke="#2D7DD2" strokeWidth="2" strokeLinejoin="round" />
        <path d="M19 24l3 3 7-7" stroke="#2D7DD2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function WhyUsSection() {
  return (
    <section id="why-us" className="relative bg-white py-24 lg:py-32 overflow-hidden">
      {/* Geometric accent - top-left corner */}
      <div
        className="absolute top-0 left-0 w-80 h-80 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 0% 0%, rgba(45,125,210,0.07) 0%, transparent 70%)",
        }}
      />
      {/* Bottom-right accent */}
      <div
        className="absolute bottom-0 right-0 w-80 h-80 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 100% 100%, rgba(45,125,210,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Top border accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #2D7DD2 50%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-condensed font-semibold text-xs tracking-[0.35em] text-[#2D7DD2] uppercase block mb-3">
            The ClearCut Difference
          </span>
          <h2 className="font-condensed font-black text-[clamp(2.5rem,6vw,4.5rem)] text-[#0A1628] uppercase tracking-tight leading-none">
            Why Choose Us
          </h2>
          <div className="w-16 h-1 bg-[#2D7DD2] mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* Trust points grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {TRUST_POINTS.map((point) => (
            <motion.div
              key={point.title}
              variants={itemVariants}
              className="group text-center lg:text-left"
            >
              {/* Icon container */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] group-hover:bg-[#2D7DD2]/10 transition-colors duration-300 mb-5 lg:justify-start">
                <div className="flex items-center justify-center w-full h-full">
                  {point.icon}
                </div>
              </div>

              <h3 className="font-condensed font-bold text-[1.3rem] text-[#0A1628] uppercase tracking-wide leading-tight mb-2">
                {point.title}
              </h3>
              <p className="font-body text-sm text-[#4B5563] leading-relaxed">
                {point.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 rounded-2xl bg-[#0A1628] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{
            background:
              "linear-gradient(135deg, #0A1628 0%, #0F2040 50%, #0A1628 100%)",
          }}
        >
          <div>
            <h3 className="font-condensed font-black text-[clamp(1.5rem,4vw,2.5rem)] text-white uppercase tracking-tight">
              Ready to see the difference?
            </h3>
            <p className="font-body text-white/50 text-sm mt-1">
              Free quotes, fast scheduling, guaranteed results.
            </p>
          </div>
          <a
            href="#contact"
            className="shimmer-btn font-condensed font-bold text-sm tracking-[0.18em] text-white uppercase px-8 py-4 rounded-xl hover:scale-105 active:scale-95 transition-transform flex-shrink-0"
          >
            Book My Free Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
