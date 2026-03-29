"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(target: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const HIGHLIGHTS = [
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
    label: "Compliance",
    desc: "Automated HOS tracking ensures adherence to all federal regulations.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    label: "Safety",
    desc: "Real-time monitoring and alerts enhance road safety for every driver.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        />
      </svg>
    ),
    label: "Efficiency",
    desc: "Optimize operations with data-driven insights and reduced admin overhead.",
  },
];

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const users = useCountUp(300, 1200, inView);
  const reviews = useCountUp(1000, 1400, inView);
  const downloads = useCountUp(1000, 1600, inView);

  return (
    <section
      id="stats"
      ref={ref}
      className="relative bg-white py-28 px-6 md:px-16 overflow-hidden"
    >
      {/* Light accent background */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-1/2 bg-linear-to-b from-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="card-gradient p-10 md:p-16 relative overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            {/* Left — Text & Counters */}
            <div className="space-y-8">
              <div className="section-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Why Navig8
              </div>

              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
                Powerful Solutions
                <br />
                <span className="gradient-text">for Your Business.</span>
              </h2>

              <p className="text-slate-600 leading-relaxed text-lg max-w-lg">
                At Navig8 ELD, we provide exceptional support and service. We
                empower fleets with the advanced tools they need to ensure
                compliance and optimization in today&apos;s industry.
              </p>

              {/* Stat counters */}
              <div className="grid grid-cols-3 gap-8 pt-4">
                {[
                  { value: users, label: "Happy Users", suffix: "+" },
                  {
                    value: reviews >= 1000 ? "1k" : reviews,
                    label: "Good Reviews",
                    suffix: "+",
                  },
                  {
                    value: downloads >= 1000 ? "1k" : downloads,
                    label: "Downloads",
                    suffix: "+",
                  },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  >
                    <div className="text-3xl md:text-4xl font-black text-slate-900 tabular-nums">
                      {inView ? stat.value : 0}
                      <span className="text-primary">{stat.suffix}</span>
                    </div>
                    <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-4">
                <a href="#about" className="btn-primary text-sm">
                  Learn More
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right — Highlight cards */}
            <div className="space-y-4">
              {HIGHLIGHTS.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.6 }}
                  className="flex gap-5 items-start bg-slate-50/50 border border-slate-100 hover:border-primary/30 rounded-2xl p-6 transition-all duration-300 group hover:translate-x-1"
                >
                  <div className="icon-box shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {h.icon}
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                      {h.label}
                    </div>
                    <div className="text-slate-500 text-sm leading-relaxed">
                      {h.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
