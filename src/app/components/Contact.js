"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/FAHADKARIM10",
    handle: "@FAHADKARIM10",
  },
  {
    label: "Twitter",
    href: "https://x.com/fahad__kar33m?s=21",
    handle: "@fahad__kar33m",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/fahad-karim-19494828b/",
    handle: "Fahad Karim",
  },
];

const ArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
  >
    <path
      d="M2 12L12 2M12 2H4M12 2V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-28 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs font-mono text-zinc-500 tracking-widest uppercase mb-3"
        >
          04 / Contact
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-4"
        >
          Let&apos;s Work Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-lg text-base text-zinc-500 leading-relaxed mb-14"
        >
          Whether you have a project in mind, a question, or just want to say
          hello — my inbox is always open. I&apos;ll get back to you as soon as
          possible.
        </motion.p>

        <div className="grid sm:grid-cols-2 gap-12">
          {/* Direct contact */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-xs font-mono text-zinc-600 tracking-widest uppercase mb-5">
              Direct
            </h3>

            <a
              href="mailto:fahadkar33m@icloud.com"
              className="group flex items-center justify-between py-3.5 border-b border-zinc-800 hover:border-zinc-600 transition-colors duration-200"
            >
              <div className="space-y-0.5">
                <span className="text-xs text-zinc-600 block">Email</span>
                <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">
                  fahadkar33m@icloud.com
                </span>
              </div>
              <ArrowIcon />
            </a>

            <a
              href="https://wa.me/923554335001"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-3.5 border-b border-zinc-800 hover:border-zinc-600 transition-colors duration-200"
            >
              <div className="space-y-0.5">
                <span className="text-xs text-zinc-600 block">WhatsApp</span>
                <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">
                  +92 355 433 5001
                </span>
              </div>
              <ArrowIcon />
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xs font-mono text-zinc-600 tracking-widest uppercase mb-5">
              Socials
            </h3>
            <div className="space-y-1">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-3.5 border-b border-zinc-800 hover:border-zinc-600 transition-colors duration-200"
                >
                  <div className="space-y-0.5">
                    <span className="text-xs text-zinc-600 block">
                      {social.label}
                    </span>
                    <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">
                      {social.handle}
                    </span>
                  </div>
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
