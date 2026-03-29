"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const SERVICES = [
  {
    id: "01",
    title: "Electronic Logging Devices",
    description:
      "Automated Hours of Service (HOS) tracking ensures regulatory compliance with automatic logging of driving hours and rest periods. Real-time data on driver status and vehicle performance.",
    tags: ["HOS Tracking", "Real-Time Data", "FMCSA Ready"],
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V19.5a2.25 2.25 0 002.25 2.25h.75"
        />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Fleet Management Solutions",
    description:
      "Monitor your fleet's location and performance in real-time for optimal route planning and reduced fuel consumption. Timely maintenance notifications prevent costly breakdowns.",
    tags: ["GPS Tracking", "Route Optimization", "Maintenance Alerts"],
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
        />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Compliance & Reporting",
    description:
      "Stay compliant with federal and state regulations using our advanced compliance tools. Simplify report generation and submission with our user-friendly platform — zero paperwork.",
    tags: ["DOT Compliant", "Auto Reports", "Audit Ready"],
    icon: (
      <svg
        className="w-6 h-6"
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
    id: "04",
    title: "Safety & Risk Management",
    description:
      "Track and analyze driver behavior to promote safe driving practices and reduce accident risks. Efficiently manage and report incidents to minimize downtime.",
    tags: ["Driver Scoring", "Incident Reports", "Risk Analytics"],
    icon: (
      <svg
        className="w-6 h-6"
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
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      ref={ref}
      className="relative bg-white py-28 overflow-hidden"
    >
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />

      {/* Very light purple tint on upper background */}
      <div className="absolute top-0 left-0 w-full h-64 bg-linear-to-b from-primary/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-badge mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            What We Offer
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-deep leading-[1.05] tracking-tight"
            >
              Built for Your
              <br />
              <span className="gradient-text">Operations</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-500 max-w-md leading-relaxed lg:text-right"
            >
              Navig8 ELD offers full-stack fleet solutions — from electronic
              logging to driver safety analytics — built around how your
              business actually runs.
            </motion.p>
          </div>
        </div>

        {/* Services grid — 2 cols on desktop, numbered cards */}
        <div className="grid md:grid-cols-2 gap-px bg-slate-100 rounded-3xl overflow-hidden border border-slate-100">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
              className="group relative bg-white hover:bg-slate-50/80 transition-colors duration-400 p-10 cursor-default"
            >
              {/* Watermark number */}
              <div className="absolute top-6 right-8 text-7xl font-black text-slate-100 group-hover:text-primary/5 transition-colors duration-500 select-none leading-none">
                {service.id}
              </div>

              {/* Accent line on hover */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-primary to-primary-light group-hover:w-full transition-all duration-600" />

              {/* Icon */}
              <div className="icon-box mb-7 group-hover:bg-linear-to-br group-hover:from-primary group-hover:to-primary-dark group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-slate-500 text-sm leading-relaxed mb-7">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold text-primary bg-primary/6 border border-primary/12 px-3 py-1.5 rounded-full uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
