"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const techStack = [
  { name: "HTML", category: "Core" },
  { name: "CSS", category: "Core" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "React JS", category: "Framework" },
  { name: "Next.js", category: "Framework" },
  { name: "TypeScript", category: "Language" },
];

const tools = [
  { name: "Claude Code", category: "AI" },
  { name: "Claude Design", category: "AI" },
  { name: "Git", category: "Dev Tools" },
  { name: "GitHub", category: "Dev Tools" },
];

function SkillBadge({ name, category, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      whileHover={{ y: -2 }}
      className="group flex flex-col gap-1.5 p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:border-zinc-600 hover:bg-zinc-900 transition-all duration-200 cursor-default"
    >
      <span className="text-xs font-mono text-zinc-600 tracking-widest uppercase">
        {category}
      </span>
      <span className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
        {name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-28 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs font-mono text-zinc-500 tracking-widest uppercase mb-3"
        >
          02 / Skills
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-12"
        >
          Technologies & Tools
        </motion.h2>

        <div className="space-y-10">
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-xs font-mono text-zinc-600 tracking-widest uppercase mb-4"
            >
              Tech Stack
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {techStack.map((skill, i) => (
                <SkillBadge key={skill.name} {...skill} index={i} />
              ))}
            </div>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-xs font-mono text-zinc-600 tracking-widest uppercase mb-4"
            >
              Tools
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {tools.map((tool, i) => (
                <SkillBadge key={tool.name} {...tool} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
