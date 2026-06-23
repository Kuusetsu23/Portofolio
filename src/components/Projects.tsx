"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "@/data/portfolio";

const categories = ["Semua", "Web", "Backend", "AR/VR", "Mobile"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("Semua");

  const filtered =
    filter === "Semua"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="text-sm font-mono text-indigo-400 mb-2">03 — Portofolio</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Proyek Pilihan
          </h2>
          <p className="text-white/50 mt-3 max-w-xl">
            Beberapa proyek yang sudah saya bangun — dari aplikasi web, REST API,
            sampai pengalaman AR/VR.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                  : "bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-indigo-500/40 hover:bg-white/[0.04] transition-all overflow-hidden"
              >
                {/* glow on hover */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500/0 group-hover:bg-indigo-500/10 rounded-full blur-3xl transition-all duration-500" />

                <div className="relative flex items-start justify-between mb-3">
                  <span className="text-xs font-mono px-2 py-1 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-xs text-yellow-300">★ Unggulan</span>
                  )}
                </div>

                <h3 className="relative text-lg font-semibold text-white mb-2 group-hover:text-indigo-200 transition-colors">
                  {project.title}
                </h3>
                <p className="relative text-sm text-white/60 leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="relative flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded bg-white/5 text-white/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="relative flex items-center gap-4 mt-5 pt-4 border-t border-white/5">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors"
                  >
                    <FiGithub /> Kode
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors"
                    >
                      <FiExternalLink /> Demo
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
