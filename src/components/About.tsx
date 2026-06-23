"use client";

import { motion } from "framer-motion";
import { profile, skillGroups } from "@/data/portfolio";
import { iconMap } from "@/lib/icons";

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading kicker="01 — Tentang Saya" title="Siapa Saya" />

        <div className="grid md:grid-cols-5 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 space-y-4"
          >
            {profile.about.map((para, i) => (
              <p key={i} className="text-white/70 leading-relaxed">
                {para}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 p-6 rounded-2xl border border-white/10 bg-white/[0.02]"
          >
            <h3 className="font-semibold text-white mb-4">Info Singkat</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between">
                <span className="text-white/40">Nama</span>
                <span className="text-white/80">{profile.name}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/40">Role</span>
                <span className="text-white/80">{profile.role}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/40">Fokus</span>
                <span className="text-white/80">{profile.specialty}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/40">Lokasi</span>
                <span className="text-white/80">{profile.location}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/40">Status</span>
                <span className="text-green-400">Open to Work</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* SKILLS */}
        <div id="skills" className="mt-24 scroll-mt-24">
          <SectionHeading kicker="02 — Keahlian" title="Tech Stack & Skills" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: gi * 0.1 }}
                className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-indigo-500/30 transition-colors"
              >
                <h4 className="text-sm font-semibold text-indigo-300 mb-4">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => {
                    const Icon = iconMap[skill.icon];
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/80 hover:bg-white/10 transition-colors"
                        title={skill.name}
                      >
                        {Icon && (
                          <Icon style={{ color: skill.color }} className="text-base" />
                        )}
                        {skill.name}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-10"
    >
      <p className="text-sm font-mono text-indigo-400 mb-2">{kicker}</p>
      <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
    </motion.div>
  );
}
