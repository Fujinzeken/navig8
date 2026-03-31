"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Showcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="showcase"
      ref={ref}
      className="relative bg-white py-28 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-badge mb-6 mx-auto"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Seamless Platform
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black text-slate-900 leading-none tracking-tight"
          >
            Everything in <span className="gradient-text">One Place.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 mt-6 text-lg max-w-2xl mx-auto border-l-2 border-primary/20 pl-6 text-left inline-block"
          >
            Monitor your entire fleet from our high-performance dashboard.
            Real-time tracking, compliance status, and driver performance — all
            distilled into a beautiful, intuitive interface.
          </motion.p>
        </div>

        {/* Mockup Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Main Mockup */}
          <div className="relative z-10 group">
            <div className="absolute -inset-4 bg-primary/10 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative shadow-2xl shadow-primary/20 rounded-4xl overflow-hidden border-8 border-slate-950 bg-slate-950"
            >
              <Image
                src="/iPad-Pro-mockup.png"
                alt="Navig8 Dashboard Mockup"
                width={1200}
                height={800}
                className="w-full h-auto"
                priority
              />
            </motion.div>
          </div>

          {/* Floating UI Elements (Deco) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute -left-12 top-1/4 z-20 hidden lg:block"
          >
            <div className="bg-white/90 backdrop-blur-md border border-slate-200 p-4 rounded-2xl shadow-xl space-y-3 w-48">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Live Status
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: "85%" } : {}}
                  transition={{ delay: 1.2, duration: 1.5 }}
                  className="h-full bg-emerald-500"
                />
              </div>
              <p className="text-xs font-bold text-slate-800">
                Fleet Efficiency: 94%
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute -right-10 bottom-1/4 z-20 hidden lg:block"
          >
            <div className="bg-primary/95 backdrop-blur-md border border-primary/20 p-4 rounded-2xl shadow-2xl text-white space-y-2 w-56">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                Upcoming Tasks
              </p>
              <ul className="space-y-2">
                {[
                  "DVIR Review - Truck #402",
                  "HOS Audit - Team Alpha",
                  "Route Optimization",
                ].map((task, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-[11px] font-medium"
                  >
                    <svg
                      className="w-3 h-3 text-accent"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    </svg>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature Grid Below Mockup */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          {[
            {
              title: "Unified View",
              desc: "Manage drivers, logs, and routes from a single high-fidelity interface.",
            },
            {
              title: "Auto-Reporting",
              desc: "Generate FMCSA-ready reports with one click — no manual filing required.",
            },
            {
              title: "Cloud Sync",
              desc: "Seamless synchronization between mobile devices and the headquarters dashboard.",
            },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="p-6 border-l border-slate-100 hover:border-primary/50 transition-colors duration-300"
            >
              <h4 className="text-lg font-black text-slate-950 mb-2">
                {f.title}
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
