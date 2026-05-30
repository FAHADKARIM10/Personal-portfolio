"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    number: "01",
    title: "Coming Soon",
    description:
      "This project is currently in development. Check back soon for updates.",
    tags: ["React", "Next.js"],
    href: "#",
    wip: true,
  },
  {
    number: "02",
    title: "Coming Soon",
    description:
      "This project is currently in development. Check back soon for updates.",
    tags: ["TypeScript", "Tailwind"],
    href: "#",
    wip: true,
  },
  {
    number: "03",
    title: "Coming Soon",
    description:
      "This project is currently in development. Check back soon for updates.",
    tags: ["Next.js", "CSS"],
    href: "#",
    wip: true,
  },
];

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.1,
      }}
      className="group relative flex flex-col gap-5 p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all duration-300"
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-mono text-zinc-700 tracking-widest">
          {project.number}
        </span>
        {project.wip && (
          <span className="text-xs font-mono text-zinc-600 tracking-wider px-2 py-0.5 rounded-full border border-zinc-800">
            WIP
          </span>
        )}
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-zinc-200 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-zinc-500 leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-28 px-6 max-w-5xl mx-auto">
      <div ref={ref}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs font-mono text-zinc-500 tracking-widest uppercase mb-3"
        >
          03 / Projects
        </motion.p>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-zinc-100"
          >
            Selected Work
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-sm text-zinc-600 max-w-xs sm:text-right"
          >
            Projects are being added — this section will be fully populated soon.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.number} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
