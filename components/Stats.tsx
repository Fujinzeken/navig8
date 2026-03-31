"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const useCountUp = (end: number, duration: number, inView: boolean) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, inView]);

  return count;
};

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const activeUsers = useCountUp(550, 2000, inView);
  const countries = useCountUp(48, 2000, inView);
  const support = useCountUp(99, 2000, inView);

  return (
    <section
      id="stats"
      ref={ref}
      className="relative bg-deep-gradient py-28 overflow-hidden"
    >
      {/* Glow blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="section-badge mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-light" />
              Real impact
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight mb-8">
              Reliable Solutions
              <br />
              <span className="gradient-text">Proven Results.</span>
            </h2>
            <p className="text-white/50 text-lg leading-relaxed max-w-xl">
              We focus on the metrics that matter. Our platform is designed to
              help you focus on the road while we take care of the details —
              from compliance to cost savings.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                value: activeUsers,
                suffix: "+",
                label: "Active Daily Users",
                desc: "Fleets trusting Navig8 every day.",
              },
              {
                value: countries,
                suffix: " States",
                label: "Presence",
                desc: "Operational across the entire country.",
              },
              {
                value: support,
                suffix: "%",
                label: "Uptime Support",
                desc: "Our systems are always online.",
              },
              {
                value: 24,
                suffix: "/7",
                label: "Expert Help",
                desc: "Support that never takes a break.",
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                className="card-glass p-8 group hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="text-3xl font-black text-white mb-2 flex items-baseline gap-1">
                  {stat.value}
                  <span className="text-primary-light text-xl">
                    {stat.suffix}
                  </span>
                </div>
                <div className="text-white font-bold text-sm mb-2">
                  {stat.label}
                </div>
                <div className="text-white/30 text-xs leading-relaxed">
                  {stat.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
