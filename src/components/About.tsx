"use client";

import { motion } from "framer-motion";
import { profile, skillGroups } from "@/data/portfolio";
import { iconMap } from "@/lib/icons";

const ease = [0.16, 1, 0.3, 1] as const;

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* About */}
        <div className="mb-24 lg:mb-32">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease }}
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-10"
          >
            Tentang Saya
          </motion.h2>

          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease, delay: 0.1 }}
              className="lg:col-span-3 space-y-4"
            >
              {profile.about.map((para, i) => (
                <p key={i} className="text-sm md:text-base text-zinc-400 leading-relaxed">
                  {para}
                </p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease, delay: 0.2 }}
              className="lg:col-span-2 card rounded-lg p-5"
            >
              <h3 className="text-sm font-semibold text-zinc-300 mb-4">Info</h3>
              <ul>
                {[
                  { label: "Nama", value: profile.name },
                  { label: "Role", value: profile.role },
                  { label: "Fokus", value: profile.specialty },
                  { label: "Lokasi", value: profile.location },
                ].map((item, i) => (
                  <li
                    key={item.label}
                    className="flex justify-between items-center py-2.5 border-b border-white/5 last:border-0"
                  >
                    <span className="text-xs text-zinc-500">{item.label}</span>
                    <span className="text-xs text-zinc-300 font-medium">{item.value}</span>
                  </li>
                ))}
                <li className="flex justify-between items-center py-2.5">
                  <span className="text-xs text-zinc-500">Status</span>
                  <span className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                    <span className="status-dot" />
                    Open to Work
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Skills */}
        <div id="skills" className="scroll-mt-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease }}
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
          >
            Tech Stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
            className="text-sm text-zinc-500 mb-10 max-w-md"
          >
            Teknologi yang saya gunakan untuk membangun produk digital.
          </motion.p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, ease, delay: gi * 0.06 }}
                className="card rounded-lg p-4"
              >
                <h4 className="text-xs font-mono text-zinc-500 mb-3">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => {
                    const Icon = iconMap[skill.icon];
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/[0.03] border border-white/5 text-xs text-zinc-400"
                      >
                        {Icon && (
                          <Icon style={{ color: skill.color }} className="text-xs" />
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
