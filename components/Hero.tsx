"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "300+", label: "Active Users" },
  { value: "1k+", label: "App Downloads" },
  { value: "98%", label: "HOS Compliance" },
  { value: "24/7", label: "Expert Support" },
];

const tickerItems = [
  "FMCSA Compliant",
  "•",
  "ELD Mandate Ready",
  "•",
  "Real-Time HOS Tracking",
  "•",
  "48-State Coverage",
  "•",
  "Automated Reporting",
  "•",
  "Driver Safety Monitoring",
  "•",
  "Instant DVIR",
  "•",
  "GPS Fleet Tracking",
  "•",
  "FMCSA Compliant",
  "•",
  "ELD Mandate Ready",
  "•",
  "Real-Time HOS Tracking",
  "•",
  "48-State Coverage",
  "•",
  "Automated Reporting",
  "•",
  "Driver Safety Monitoring",
  "•",
  "Instant DVIR",
  "•",
  "GPS Fleet Tracking",
  "•",
];

const hosSegments = [
  { label: "Driving", hours: 8, color: "bg-primary" },
  { label: "On Duty", hours: 2, color: "bg-accent" },
  { label: "Rest", hours: 10, color: "bg-emerald-500" },
  { label: "Off Duty", hours: 4, color: "bg-white/10" },
];

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1920&q=80')",
        }}
      />

      {/* Dark overlay layers — lighter so image breathes */}
      <div className="absolute inset-0 bg-[#0b0a14]/55" />
      <div className="absolute inset-0 bg-linear-to-br from-[#130e2a]/40 via-transparent to-[#0b0a14]/70" />
      <div className="absolute inset-0 bg-linear-to-t from-[#0b0a14] via-transparent to-transparent" />

      {/* Subtle mesh & dots over image */}
      <div className="absolute inset-0 bg-mesh opacity-40" />
      <div className="absolute inset-0 bg-dots opacity-20" />

      {/* Glow blobs — very subtle purple accents */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 -left-48 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-primary/4 rounded-full blur-[80px] pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
          <div className="max-w-2xl">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-3 bg-primary/10 border border-primary/20 rounded-full px-5 py-2 mb-10 backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-light opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-light" />
                </span>
                <span className="text-primary-light text-sm font-semibold tracking-wide uppercase">
                  ELD Mandate Compliant · FMCSA Approved
                </span>
              </motion.div>

              {/* Heading */}
              <div className="overflow-hidden mb-2">
                <motion.h1
                  initial={{ y: 80 }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight"
                >
                  Enhancing
                </motion.h1>
              </div>
              <div className="overflow-hidden mb-2">
                <motion.h1
                  initial={{ y: 80 }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{
                    duration: 0.8,
                    ease: [0.33, 1, 0.68, 1],
                    delay: 0.08,
                  }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight"
                >
                  Fleet <span className="gradient-text">Safety</span>
                </motion.h1>
              </div>
              <div className="overflow-hidden mb-8">
                <motion.h1
                  initial={{ y: 80 }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{
                    duration: 0.8,
                    ease: [0.33, 1, 0.68, 1],
                    delay: 0.16,
                  }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight"
                >
                  & <span className="gradient-text">Compliance.</span>
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-lg text-white/50 mb-10 max-w-lg leading-relaxed"
              >
                Navig8 ELD is revolutionizing the transportation industry with
                advanced electronic logging devices designed to ensure
                compliance, boost safety, and enhance operational efficiency.{" "}
                <span className="text-white/80 font-medium">
                  Built for the road ahead.
                </span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="flex flex-wrap gap-4 mb-12"
              >
                <a href="#contact" className="btn-primary text-sm">
                  Try It Free →
                </a>
                <a href="#services" className="btn-outline text-sm">
                  Our Services
                </a>
              </motion.div>

              {/* Stat strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="grid grid-cols-4 gap-6 pt-8 border-t border-white/8"
              >
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.7 + i * 0.08 }}
                  >
                    <div className="text-2xl sm:text-3xl font-black text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/35 mt-1 font-medium tracking-wide">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="relative z-10 bg-primary py-4 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {tickerItems.map((item, i) => (
            <span
              key={i}
              className={`mx-4 text-xs font-bold tracking-[0.15em] uppercase ${
                item === "•" ? "text-white/30" : "text-white"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
