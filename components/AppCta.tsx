"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TRUST_BADGES = [
  "FMCSA Authorized",
  "DOT Compliant",
  "ELD Mandate Ready",
  "256-bit Encrypted",
  "24/7 Support",
];

const APP_FEATURES = [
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
    text: "Instant HOS compliance logging",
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
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
    text: "Real-time GPS fleet tracking",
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
          d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
        />
      </svg>
    ),
    text: "Instant maintenance & safety alerts",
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
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
        />
      </svg>
    ),
    text: "Full driver performance analytics",
  },
];

export default function AppCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-28 px-6 md:px-16 overflow-hidden bg-white"
    >
      {/* Subtle accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section badge */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-badge"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Available Now
          </motion.div>
        </div>

        {/* Headline */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl xl:text-7xl font-black text-slate-900 leading-[0.95] tracking-tight mb-6"
          >
            Get The App Now
            <br />
            <span className="gradient-text">and Start Using Today</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed"
          >
            Download the Navig8 ELD app and have full control of your fleet in
            your pocket. Available on iOS and Android — free to try.
          </motion.p>
        </div>

        {/* Main CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="card-gradient relative max-w-4xl mx-auto mb-12 shadow-2xl shadow-primary/5"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center relative">
            {/* Left — features list */}
            <div className="space-y-6">
              <div className="text-slate-900 font-black text-2xl mb-2">
                Everything in your pocket
              </div>
              <div className="space-y-4">
                {APP_FEATURES.map((f, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="icon-box shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      {f.icon}
                    </div>
                    <span className="text-slate-600 font-medium text-sm leading-snug">
                      {f.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — download buttons + rating */}
            <div className="flex flex-col gap-5">
              {/* Star rating */}
              <div className="flex items-center gap-3 mb-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 text-accent"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="text-slate-900 font-black text-sm">4.9</span>
                <span className="text-slate-400 text-xs">· 1k+ reviews</span>
              </div>

              {/* App Store button */}
              <a
                href="#"
                className="flex items-center gap-4 bg-slate-950 rounded-2xl px-6 py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
              >
                <svg
                  className="w-8 h-8 shrink-0 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] text-white/40 leading-none font-bold uppercase tracking-wider">
                    Available on the
                  </div>
                  <div className="text-lg font-black text-white leading-tight mt-1">
                    App Store
                  </div>
                </div>
                <svg
                  className="w-4 h-4 text-white/20 ml-auto group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>

              {/* Play Store button */}
              <a
                href="#"
                className="flex items-center gap-4 bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl group"
              >
                <svg
                  className="w-8 h-8 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M3.18 23.5c.3.16.64.18.96.06l12.84-7.4-2.76-2.76L3.18 23.5z"
                    fill="#EA4335"
                  />
                  <path
                    d="M21.54 10.27L18.5 8.5l-3.1 3.1 3.1 3.1 3.06-1.77a1.54 1.54 0 000-2.66z"
                    fill="#FBBC04"
                  />
                  <path
                    d="M3.18.5C2.86.38 2.52.4 2.22.56L13.4 11.6l2.76-2.76L3.18.5z"
                    fill="#4285F4"
                  />
                  <path
                    d="M2.22.56A1.54 1.54 0 001 2.03v19.94c0 .63.36 1.18.9 1.47L13.4 12.4 2.22.56z"
                    fill="#34A853"
                  />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] text-slate-400 leading-none font-bold uppercase tracking-wider">
                    Get it on
                  </div>
                  <div className="text-lg font-black text-slate-900 leading-tight mt-1">
                    Google Play
                  </div>
                </div>
                <svg
                  className="w-4 h-4 text-slate-200 ml-auto group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>

              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest text-center mt-1">
                Free to download · No credit card required
              </p>
            </div>
          </div>
        </motion.div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 pt-10 border-t border-slate-100">
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]"
            >
              <svg
                className="w-4 h-4 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
