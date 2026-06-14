"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/config/site";

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative bg-[#0A1628] py-24 lg:py-32 overflow-hidden noise-overlay"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(45,125,210,0.06) 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 dot-grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-condensed font-semibold text-xs tracking-[0.35em] text-[#4A94E8] uppercase block mb-3">
            Testimonials
          </span>
          <h2 className="font-condensed font-black text-[clamp(2.5rem,6vw,4.5rem)] text-white uppercase tracking-tight leading-none">
            What Our Customers Say
          </h2>
          <div className="w-16 h-1 bg-[#2D7DD2] mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* Review cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {testimonials.map((review) => (
            <motion.div
              key={review.name}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className={`relative flex flex-col rounded-2xl p-7 ${
                review.featured
                  ? "border border-[#2D7DD2]/60"
                  : "border border-white/8"
              }`}
              style={{
                background: review.featured
                  ? "linear-gradient(145deg, #0F2040 0%, #0A1628 100%)"
                  : "rgba(255,255,255,0.03)",
                boxShadow: review.featured
                  ? "0 0 40px rgba(45,125,210,0.12)"
                  : undefined,
              }}
            >
              {review.featured && (
                <div className="absolute -top-3 left-6">
                  <span className="font-condensed font-bold text-[0.65rem] tracking-[0.2em] bg-[#2D7DD2] text-white uppercase px-3 py-1 rounded-full">
                    Featured Review
                  </span>
                </div>
              )}

              {/* Quote mark */}
              <div
                className="font-condensed font-black text-6xl leading-none mb-4 select-none"
                style={{ color: review.color, opacity: 0.4 }}
                aria-hidden="true"
              >
                &ldquo;
              </div>

              <p className="font-body text-sm text-white/70 leading-relaxed flex-1 mb-6">
                {review.text}
              </p>

              {/* Divider */}
              <div className="h-px bg-white/10 mb-5" />

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-condensed font-bold text-white text-sm flex-shrink-0"
                    style={{ backgroundColor: review.color }}
                  >
                    {review.initials}
                  </div>
                  <div>
                    <div className="font-condensed font-bold text-sm text-white uppercase tracking-wide">
                      {review.name}
                    </div>
                    <div className="font-body text-xs text-white/40 mt-0.5">
                      {review.location}
                    </div>
                  </div>
                </div>
                <StarRating count={review.rating} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Google badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center gap-3 mt-12"
        >
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <svg key={i} className="w-5 h-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="font-condensed font-semibold text-sm text-white/60 tracking-wide">
            5.0 on Google · 80+ Reviews
          </span>
        </motion.div>
      </div>
    </section>
  );
}
