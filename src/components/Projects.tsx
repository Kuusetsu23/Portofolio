"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;
const categories = ["Semua", "Web", "Backend", "AR/VR", "Mobile"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("Semua");

  const filtered =
    filter === "Semua"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 lg:py-32 px-6 lg:px-12 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease }}
          className="mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Proyek
          </h2>
          <p className="text-sm text-zinc-500 max-w-md leading-relaxed">
            Beberapa proyek yang sudah saya bangun.
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease, delay: 0.1 }}
          className="flex flex-wrap gap-1.5 mb-8"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                filter === cat
                  ? "bg-accent text-white"
                  : "bg-white/[0.03] text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.05] border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease, delay: i * 0.04 }}
                className="card rounded-lg p-5 flex flex-col group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-[10px] text-amber-400/70">Featured</span>
                  )}
                </div>

                <h3 className="text-sm font-semibold text-zinc-200 mb-1.5 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs text-zinc-500 leading-relaxed flex-1 mb-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.03] text-zinc-500 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    <FiGithub className="text-sm" />
                    Kode
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      <FiExternalLink className="text-sm" />
                      Demo
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
