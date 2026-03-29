"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TIMELINE = [
  {
    year: "2018",
    text: "Navig8 ELD founded with a mission to simplify fleet compliance for commercial carriers.",
  },
  {
    year: "2021",
    text: "Launched real-time HOS tracking — helping drivers stay compliant on every mile.",
  },
  {
    year: "2022",
    text: "Expanded to full fleet management suite with GPS integration and DVIR.",
  },
  {
    year: "2026",
    text: "550 active users, 1k+ downloads, growing coast to coast across 48 states.",
  },
];

const VALUES = [
  {
    title: "Innovation",
    desc: "Continuous improvement and staying at the forefront of fleet technology.",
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
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
        />
      </svg>
    ),
  },
  {
    title: "Reliability",
    desc: "Dependable, always-on solutions designed for seamless integration into your operations.",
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
  },
  {
    title: "Support",
    desc: "Available 24/7 to provide expert assistance, whenever and wherever you need it.",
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
          d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z"
        />
      </svg>
    ),
  },
];

const STATS = [
  { value: "550+", label: "Active Users" },
  { value: "250", label: "Team Members" },
  { value: "425+", label: "Clients Worldwide" },
  { value: "8+", label: "Years in Business" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-deep-gradient py-28 overflow-hidden glow-top"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-dots opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main split: timeline left, text right */}
        <div className="grid lg:grid-cols-2 gap-20 items-start mb-24">
          {/* Left — Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div
              className="section-badge mb-8"
              style={{
                background: "rgba(102,16,242,0.1)",
                borderColor: "rgba(102,16,242,0.2)",
                color: "var(--color-primary-light)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary-light" />
              Our Story
            </div>

            <div className="relative space-y-8">
              {/* Vertical connector */}
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-linear-to-b from-primary/50 via-primary/20 to-transparent" />

              {TIMELINE.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.12 }}
                  className="flex gap-6 pl-9 relative"
                >
                  {/* Dot */}
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-deep border-2 border-primary/50 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary-light" />
                  </div>

                  <div>
                    <div className="text-primary-light text-xs font-black tracking-widest mb-1">
                      {item.year}
                    </div>
                    <div className="text-white/60 text-sm leading-relaxed">
                      {item.text}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mini stat row below timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 gap-4 mt-12"
            >
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="card-glass rounded-xl p-5 text-center"
                >
                  <div className="text-2xl font-black text-white mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs text-white/35 font-medium tracking-wide">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="space-y-7"
          >
            <div>
              <span className="text-white/30 text-sm font-semibold uppercase tracking-widest block mb-4">
                Navig8 ELD
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight">
                Your Fleet,
                <br />
                <span className="gradient-text">Our Priority.</span>
              </h2>
            </div>

            <p className="text-white/50 leading-relaxed text-lg">
              At Navig8 ELD, our mission is to enhance the safety of commercial
              motor vehicles, ensuring compliance with federal regulations while
              optimizing operational efficiency. We leverage cutting-edge
              technology to make every journey safer and more productive.
            </p>

            <p className="text-white/50 leading-relaxed">
              <span className="text-white font-semibold">Who We Are — </span>A
              team of experienced professionals passionate about innovation and
              safety. Our expertise spans technology, data analytics, and fleet
              management — delivering comprehensive solutions tailored to the
              transportation industry&apos;s real needs.
            </p>

            <div className="pt-2">
              <a href="#contact" className="btn-primary text-sm inline-flex">
                Get Started Free →
              </a>
            </div>
          </motion.div>
        </div>

        {/* Values row */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="mb-10"
          >
            <h3 className="text-2xl font-black text-white">Our Values</h3>
            <p className="text-white/35 mt-2 text-sm max-w-md">
              From innovative solutions to dependable products — we build every
              feature around what fleet operators actually need.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.55 + i * 0.1 }}
                className="card-glass rounded-2xl p-7 group hover:-translate-y-1 transition-transform duration-300"
              >
                <div
                  className="icon-box mb-5 group-hover:bg-linear-to-br group-hover:from-primary group-hover:to-primary-dark group-hover:text-white transition-all duration-300"
                  style={{
                    background: "rgba(102,16,242,0.1)",
                    color: "var(--color-primary-light)",
                  }}
                >
                  {v.icon}
                </div>
                <h4 className="text-white font-bold text-lg mb-2">{v.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
