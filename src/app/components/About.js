"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          className="text-xs font-mono text-zinc-500 tracking-widest uppercase mb-3"
        >
          01 / About
        </motion.p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0.1}
          className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-12"
        >
          A bit about me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={0.2}
            className="space-y-4 text-zinc-400 leading-relaxed"
          >
            <p>
              I&apos;m Fahad Karim, a frontend developer passionate about
              crafting digital experiences that are both visually refined and
              technically solid. I believe great UI is the intersection of
              design intuition and clean code.
            </p>
            <p>
              My focus is on building performant, accessible web applications
              using the modern JavaScript ecosystem. I pay close attention to
              micro-interactions, layout precision, and the small details that
              make an interface feel polished and intentional.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m exploring new tools in the
              frontend space, contributing to open source, or following the
              latest in web standards and design systems.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={0.3}
            className="space-y-4"
          >
            {[
              { label: "Location", value: "Pakistan" },
              { label: "Availability", value: "Open to opportunities" },
              { label: "Focus", value: "Frontend Development" },
              { label: "Currently using", value: "Next.js + TypeScript" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex justify-between items-center py-3 border-b border-zinc-800"
              >
                <span className="text-xs font-mono text-zinc-500 tracking-wider uppercase">
                  {item.label}
                </span>
                <span className="text-sm text-zinc-300">{item.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
