"use client";

import {
  useState,
  useRef,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";

/* ── CSS texture helpers ── */
const drivewayBefore: React.CSSProperties = {
  background: [
    "radial-gradient(ellipse 48% 32% at 28% 42%, rgba(15,10,0,0.6) 0%, transparent 72%)",
    "radial-gradient(ellipse 32% 24% at 68% 68%, rgba(20,14,0,0.5) 0%, transparent 65%)",
    "radial-gradient(ellipse 22% 18% at 82% 28%, rgba(12,8,0,0.45) 0%, transparent 55%)",
    "radial-gradient(ellipse 18% 14% at 42% 82%, rgba(18,12,0,0.38) 0%, transparent 50%)",
    "repeating-linear-gradient(0deg, transparent 0px, transparent 59px, rgba(0,0,0,0.14) 59px, rgba(0,0,0,0.14) 60px)",
    "repeating-linear-gradient(90deg, transparent 0px, transparent 59px, rgba(0,0,0,0.09) 59px, rgba(0,0,0,0.09) 60px)",
    "linear-gradient(155deg, #373737 0%, #2b2b2b 55%, #353535 100%)",
  ].join(", "),
};

const drivewayAfter: React.CSSProperties = {
  background: [
    "repeating-linear-gradient(0deg, transparent 0px, transparent 59px, rgba(0,0,0,0.055) 59px, rgba(0,0,0,0.055) 60px)",
    "repeating-linear-gradient(90deg, transparent 0px, transparent 59px, rgba(0,0,0,0.04) 59px, rgba(0,0,0,0.04) 60px)",
    "linear-gradient(155deg, #d3cfc9 0%, #c7c3bd 55%, #d0ccc7 100%)",
  ].join(", "),
};

const houseBefore: React.CSSProperties = {
  background: [
    "radial-gradient(ellipse 75% 28% at 50% 18%, rgba(28,48,8,0.38) 0%, transparent 80%)",
    "radial-gradient(ellipse 55% 22% at 28% 65%, rgba(22,42,6,0.32) 0%, transparent 72%)",
    "radial-gradient(ellipse 45% 18% at 78% 48%, rgba(25,44,7,0.28) 0%, transparent 65%)",
    "repeating-linear-gradient(180deg, transparent 0px, transparent 18px, rgba(0,0,0,0.13) 18px, rgba(0,0,0,0.13) 19px, transparent 19px, transparent 22px, rgba(0,0,0,0.05) 22px, rgba(0,0,0,0.05) 23px)",
    "linear-gradient(175deg, #8fa17c 0%, #7d8f6a 55%, #88997a 100%)",
  ].join(", "),
};

const houseAfter: React.CSSProperties = {
  background: [
    "repeating-linear-gradient(180deg, transparent 0px, transparent 18px, rgba(0,0,0,0.055) 18px, rgba(0,0,0,0.055) 19px, transparent 19px, transparent 22px, rgba(0,0,0,0.025) 22px, rgba(0,0,0,0.025) 23px)",
    "linear-gradient(175deg, #f0ede7 0%, #e8e5df 55%, #f2efe9 100%)",
  ].join(", "),
};

/* ── Slider component ── */
function BeforeAfterSlider({
  title,
  beforeStyle,
  afterStyle,
  beforeLabel,
  afterLabel,
}: {
  title: string;
  beforeStyle: React.CSSProperties;
  afterStyle: React.CSSProperties;
  beforeLabel: string;
  afterLabel: string;
}) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const calcPos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const pct = Math.max(2, Math.min(98, ((clientX - left) / width) * 100));
    setPos(pct);
  }, []);

  const onMouseDown = () => { dragging.current = true; };
  const onMouseUp = () => { dragging.current = false; };
  const onMouseMove = (e: React.MouseEvent) => {
    if (dragging.current) calcPos(e.clientX);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      calcPos(e.touches[0].clientX);
    };

    el.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      el.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [calcPos]);

  return (
    <div>
      <p className="font-condensed font-bold text-xs tracking-[0.25em] text-[#4A94E8] uppercase text-center mb-4">
        {title}
      </p>
      <div
        ref={containerRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onTouchStart={() => { dragging.current = true; }}
        onTouchEnd={() => { dragging.current = false; }}
        className="relative h-64 sm:h-80 rounded-2xl overflow-hidden cursor-ew-resize select-none"
        style={{ touchAction: "none" }}
        role="img"
        aria-label={`Before and after comparison: ${title}`}
      >
        {/* Before - full width, visible on right of slider */}
        <div className="absolute inset-0" style={beforeStyle} />

        {/* After - clipped to left portion of slider */}
        <div
          className="absolute inset-0"
          style={{
            ...afterStyle,
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
          }}
        />

        {/* Divider */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.6)] z-10"
          style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
        >
          {/* Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center gap-0.5">
            <svg className="w-3 h-3 text-[#0A1628]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <svg className="w-3 h-3 text-[#0A1628]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-3 z-20">
          <span className="font-condensed font-bold text-xs tracking-[0.2em] uppercase bg-black/60 text-white/90 px-2.5 py-1 rounded-lg backdrop-blur-sm">
            Before
          </span>
        </div>
        <div className="absolute top-3 right-3 z-20">
          <span className="font-condensed font-bold text-xs tracking-[0.2em] uppercase bg-[#2D7DD2]/85 text-white px-2.5 py-1 rounded-lg backdrop-blur-sm">
            After
          </span>
        </div>

        {/* Bottom labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 pb-3 z-20">
          <span className="font-body text-[0.65rem] text-white/55">{beforeLabel}</span>
          <span className="font-body text-[0.65rem] text-white/80 text-right">{afterLabel}</span>
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfterSection() {
  return (
    <section
      id="before-after"
      className="relative bg-[#0F1F3D] py-24 lg:py-32 overflow-hidden"
    >
      {/* Background texture */}
      <div className="absolute inset-0 dot-grid-bg opacity-40 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(45,125,210,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-condensed font-semibold text-xs tracking-[0.35em] text-[#4A94E8] uppercase block mb-3">
            Real Results
          </span>
          <h2 className="font-condensed font-black text-[clamp(2.5rem,6vw,4.5rem)] text-white uppercase tracking-tight leading-none">
            See the Difference
          </h2>
          <p className="font-body text-white/50 text-sm max-w-md mx-auto mt-4">
            Drag the slider to compare before and after. Every job gets the
            ClearCut treatment.
          </p>
          <div className="w-16 h-1 bg-[#2D7DD2] mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* Sliders */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <BeforeAfterSlider
            title="Driveway Cleaning"
            beforeStyle={drivewayBefore}
            afterStyle={drivewayAfter}
            beforeLabel="Oil stains & embedded grime"
            afterLabel="Like-new concrete finish"
          />
          <BeforeAfterSlider
            title="House Exterior Wash"
            beforeStyle={houseBefore}
            afterStyle={houseAfter}
            beforeLabel="Mildew & algae buildup"
            afterLabel="Bright, clean siding"
          />
        </motion.div>

        {/* Hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center font-body text-xs text-white/30 mt-8 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 7h8M8 12h8M8 17h4" strokeLinecap="round" />
          </svg>
          Drag slider left or right to compare
        </motion.p>
      </div>
    </section>
  );
}
