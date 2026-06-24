"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FiArrowDown, FiMail } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { profile, contact } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center">
          {/* Left: text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease }}
              className="flex items-center gap-2 mb-8"
            >
              <div className="status-dot" />
              <span className="text-xs font-mono text-zinc-400">Available for work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5"
            >
              {profile.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="text-lg md:text-xl font-medium text-zinc-300">
                {profile.role}
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-600" />
              <span className="text-lg md:text-xl text-zinc-500">
                {profile.specialty}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease }}
              className="max-w-xl text-sm md:text-base text-zinc-500 leading-relaxed mb-8"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease }}
              className="flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="btn-primary">
                Lihat Proyek
              </a>
              <a href="#contact" className="btn-ghost">
                <FiMail className="text-base" />
                Hubungi
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex items-center gap-1 mt-8"
            >
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded flex items-center justify-center text-zinc-600 hover:text-zinc-300 hover:bg-white/5 transition-colors"
                aria-label="GitHub"
              >
                <SiGithub className="text-base" />
              </a>
            </motion.div>
          </div>

          {/* Right: Avatar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <div className="w-48 h-48 rounded-full overflow-hidden border border-white/10">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.name}
                  width={192}
                  height={192}
                  className="w-full h-full object-cover"
                  priority
                  unoptimized
                />
              </div>
              <div className="absolute -bottom-2 -left-4 px-3 py-1 rounded bg-zinc-900 border border-white/10 text-xs text-zinc-400 font-mono">
                {profile.location}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-600 hover:text-zinc-400 transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest">Scroll</span>
        <FiArrowDown className="text-xs" />
      </motion.a>
    </section>
  );
}
