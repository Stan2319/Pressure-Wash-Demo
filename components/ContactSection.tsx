"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SERVICES = [
  "Driveway Cleaning",
  "House Exterior Wash",
  "Roof Soft Wash",
  "Deck & Patio",
  "Full Property Package",
  "Other / Not Sure",
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

const EMPTY: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-white border border-[#E5E7EB] text-[#0A1628] font-body text-sm rounded-xl px-4 py-3.5 placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2D7DD2] focus:ring-2 focus:ring-[#2D7DD2]/15 transition-all";

  return (
    <section id="contact" className="relative bg-white py-24 lg:py-32 overflow-hidden">
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #2D7DD2 50%, transparent 100%)",
        }}
      />

      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 20%, rgba(45,125,210,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left - info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-condensed font-semibold text-xs tracking-[0.35em] text-[#2D7DD2] uppercase block mb-3">
              Get in Touch
            </span>
            <h2 className="font-condensed font-black text-[clamp(2.5rem,5vw,4rem)] text-[#0A1628] uppercase tracking-tight leading-none mb-6">
              Get Your
              <br />
              <span className="text-[#2D7DD2]">Free Quote</span>
            </h2>
            <p className="font-body text-[#4B5563] text-sm leading-relaxed mb-10 max-w-sm">
              Fill out the form and we&apos;ll get back to you within 2 hours with
              a transparent, no-pressure quote for your property.
            </p>

            {/* Contact details */}
            <div className="space-y-5">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#2D7DD2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  label: "Call or Text",
                  value: "(813) 555-0192",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#2D7DD2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  label: "Email Us",
                  value: "hello@clearcutpws.com",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#2D7DD2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  label: "Service Area",
                  value: "Tampa Bay & Surrounding Areas",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#2D7DD2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  label: "Hours",
                  value: "Mon–Sat · 7am – 6pm",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-condensed font-bold text-xs tracking-[0.15em] text-[#9CA3AF] uppercase mb-0.5">
                      {item.label}
                    </div>
                    <div className="font-body text-sm text-[#0A1628] font-medium">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="rounded-2xl p-8 sm:p-10"
              style={{
                background: "#F9FAFB",
                boxShadow:
                  "0 4px 6px -1px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.06)",
              }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                      <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-condensed font-black text-2xl text-[#0A1628] uppercase tracking-wide mb-2">
                      Quote Request Sent!
                    </h3>
                    <p className="font-body text-sm text-[#6B7280]">
                      We&apos;ll be in touch within 2 hours with your free quote.
                      Check your email or expect a call from us soon.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm(EMPTY); }}
                      className="mt-6 font-condensed font-semibold text-sm tracking-widest text-[#2D7DD2] uppercase hover:underline"
                    >
                      Submit another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-condensed font-semibold text-xs tracking-[0.15em] text-[#374151] uppercase block mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="font-condensed font-semibold text-xs tracking-[0.15em] text-[#374151] uppercase block mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="(813) 555-0100"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-condensed font-semibold text-xs tracking-[0.15em] text-[#374151] uppercase block mb-1.5">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="font-condensed font-semibold text-xs tracking-[0.15em] text-[#374151] uppercase block mb-1.5">
                        Service Needed *
                      </label>
                      <select
                        required
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={`${inputClass} appearance-none cursor-pointer`}
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {SERVICES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="font-condensed font-semibold text-xs tracking-[0.15em] text-[#374151] uppercase block mb-1.5">
                        Message (Optional)
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us about your property or any specific areas of concern..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="shimmer-btn w-full font-condensed font-bold text-sm tracking-[0.2em] text-white uppercase py-4 rounded-xl hover:scale-[1.02] active:scale-[0.99] transition-transform mt-2"
                    >
                      Send My Free Quote Request
                    </button>

                    <p className="font-body text-center text-[0.7rem] text-[#9CA3AF] pt-1">
                      No obligation. We respond within 2 hours during business hours.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
