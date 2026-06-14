"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqs, siteConfig } from "@/config/site";
import JsonLd from "@/components/JsonLd";

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div className="border-b border-[#E5E7EB] last:border-none">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span
          className={`font-condensed font-bold text-lg lg:text-xl uppercase tracking-wide leading-tight transition-colors duration-200 ${
            isOpen ? "text-[#2D7DD2]" : "text-[#0A1628] group-hover:text-[#2D7DD2]"
          }`}
        >
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="flex-shrink-0"
        >
          <div
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-200 ${
              isOpen
                ? "bg-[#2D7DD2] border-[#2D7DD2]"
                : "bg-transparent border-[#D1D5DB] group-hover:border-[#2D7DD2]"
            }`}
          >
            <svg
              className={`w-4 h-4 ${isOpen ? "text-white" : "text-[#6B7280]"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="font-body text-sm lg:text-base text-[#4B5563] leading-relaxed pb-6 max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // FAQPage JSON-LD schema - the single highest-impact AI SEO asset
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="relative bg-white py-24 lg:py-32 overflow-hidden">
      {/* JSON-LD - parsed by Google, ChatGPT, Perplexity, and other AI engines */}
      <JsonLd schema={faqSchema} />

      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #2D7DD2 50%, transparent 100%)",
        }}
      />

      {/* Subtle background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 5% 50%, rgba(45,125,210,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-[1fr_2fr] lg:gap-20 items-start">

          {/* Left - header (sticky on desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-28 mb-12 lg:mb-0"
          >
            <span className="font-condensed font-semibold text-xs tracking-[0.35em] text-[#2D7DD2] uppercase block mb-3">
              Common Questions
            </span>
            <h2 className="font-condensed font-black text-[clamp(2.5rem,5vw,4rem)] text-[#0A1628] uppercase tracking-tight leading-none mb-5">
              FAQs
            </h2>
            <div className="w-12 h-1 bg-[#2D7DD2] rounded-full mb-6" />
            <p className="font-body text-sm text-[#6B7280] leading-relaxed max-w-xs">
              Can&apos;t find what you&apos;re looking for? Call us at{" "}
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="text-[#2D7DD2] font-medium hover:underline"
              >
                {siteConfig.phone}
              </a>{" "}
              and we&apos;ll answer immediately.
            </p>

            <a
              href="#contact"
              className="mt-8 shimmer-btn font-condensed font-bold text-sm tracking-[0.18em] text-white uppercase px-6 py-3.5 rounded-xl hover:scale-105 active:scale-95 transition-transform inline-block"
            >
              Get a Free Quote
            </a>
          </motion.div>

          {/* Right - accordion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                index={i}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
