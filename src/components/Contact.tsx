"use client";

import { motion } from "framer-motion";
import { FiMail, FiArrowUpRight } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { contact } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease }}
          className="max-w-lg"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Hubungi Saya
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed mb-8">
            Punya proyek atau pertanyaan? Jangan ragu untuk menghubungi saya.
          </p>

          <a
            href={`mailto:${contact.email}`}
            className="btn-primary mb-10"
          >
            <FiMail className="text-base" />
            Kirim Email
          </a>

          <div className="flex items-center gap-3">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <SiGithub className="text-base" />
              GitHub
              <FiArrowUpRight className="text-xs" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <FaLinkedin className="text-base" />
              LinkedIn
              <FiArrowUpRight className="text-xs" />
            </a>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-xs text-zinc-600">
            {new Date().getFullYear()} Moh Fiqhi
          </span>
          <span className="text-xs text-zinc-600">
            Dibuat dengan Next.js
          </span>
        </div>
      </div>
    </section>
  );
}
