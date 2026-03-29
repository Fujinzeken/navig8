"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#03050a] border-t border-white/5 px-6 md:px-16 py-20 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-16 mb-16">
          {/* Brand */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 2L14 6V10L8 14L2 10V6L8 2Z"
                    fill="white"
                    fillOpacity="0.95"
                  />
                  <path
                    d="M8 5L11 7V9L8 11L5 9V7L8 5Z"
                    fill="var(--color-primary-light)"
                  />
                </svg>
              </div>
              <span className="text-white font-black text-xl tracking-tight">
                Navig8<span className="text-white/40 font-medium">ELD</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
              Navig8 ELD is committed to revolutionizing the transportation
              industry by providing advanced electronic logging devices designed
              to ensure compliance, boost safety, and improve operational
              efficiency.
            </p>
            {/* Social links */}
            <div className="flex gap-4">
              {[
                {
                  label: "Facebook",
                  path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
                },
                {
                  label: "Twitter",
                  path: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-primary border border-white/5 hover:border-primary flex items-center justify-center transition-all duration-300 group"
                  aria-label={s.label}
                >
                  <svg
                    className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={s.path}
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-white font-bold text-xs mb-6 uppercase tracking-[0.2em]">
              Navigation
            </div>
            <ul className="space-y-4">
              {["Home", "Services", "About", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-slate-500 hover:text-primary-light text-sm transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <div className="text-white font-bold text-xs mb-6 uppercase tracking-[0.2em]">
              Legal
            </div>
            <ul className="space-y-4">
              {["Privacy Policy", "Terms of Service", "Support"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate-500 hover:text-primary-light text-sm transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Navig8 ELD. Proudly Serving Fleets
            Worldwide.
          </p>
          <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              Systems Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
