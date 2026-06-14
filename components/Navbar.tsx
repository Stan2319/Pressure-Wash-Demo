"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#before-after", label: "Results" },
  { href: "#why-us", label: "Why Us" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0A1628]/96 backdrop-blur-md border-b border-white/10 shadow-xl shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group flex-shrink-0">
              <div className="w-10 h-10 bg-[#2D7DD2] rounded-xl flex items-center justify-center group-hover:bg-[#4A94E8] transition-colors duration-200 shadow-lg shadow-[#2D7DD2]/30">
                {/* Water drop icon */}
                <svg
                  width="20"
                  height="22"
                  viewBox="0 0 20 22"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 1C10 1 2 8.5 2 14a8 8 0 0016 0C18 8.5 10 1 10 1z"
                    fill="white"
                  />
                  <path
                    d="M10 9C10 9 6 12.5 6 15a4 4 0 008 0C14 12.5 10 9 10 9z"
                    fill="rgba(255,255,255,0.28)"
                  />
                </svg>
              </div>
              <div>
                <div className="font-condensed font-black text-[1.3rem] text-white tracking-widest leading-none uppercase">
                  ClearCut
                </div>
                <div className="font-condensed font-semibold text-[0.6rem] text-[#4A94E8] tracking-[0.3em] uppercase leading-tight mt-0.5">
                  Pressure Washing
                </div>
              </div>
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-condensed font-semibold text-sm tracking-[0.18em] text-white/55 hover:text-white uppercase transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#2D7DD2] group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center gap-2 shimmer-btn font-condensed font-bold text-sm tracking-[0.18em] text-white uppercase px-6 py-3 rounded-xl hover:scale-105 active:scale-95 transition-transform"
            >
              Get Free Quote
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col items-center justify-center w-10 h-10 gap-[5px] focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                  menuOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                  menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-16 z-40 bg-[#0A1628]/98 backdrop-blur-md border-b border-white/10 lg:hidden"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-condensed font-semibold text-lg tracking-[0.18em] text-white/75 hover:text-white uppercase py-3 border-b border-white/10 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="shimmer-btn font-condensed font-bold text-sm tracking-[0.18em] text-white uppercase px-6 py-4 rounded-xl text-center mt-4"
              >
                Get Free Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
