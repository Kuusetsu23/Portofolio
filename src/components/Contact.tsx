"use client";

import { motion } from "framer-motion";
import { FiMail } from "react-icons/fi";
import { SiGithub, SiTryhackme, SiDiscord } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { contact, profile } from "@/data/portfolio";

export default function Contact() {
  const socials = [
    { icon: SiGithub, href: contact.github, label: "GitHub" },
    { icon: FaLinkedin, href: contact.linkedin, label: "LinkedIn" },
    contact.tryhackme
      ? { icon: SiTryhackme, href: contact.tryhackme, label: "TryHackMe" }
      : null,
    contact.discord
      ? { icon: SiDiscord, href: contact.discord, label: "Discord" }
      : null,
  ].filter(Boolean) as { icon: typeof SiGithub; href: string; label: string }[];

  return (
    <section id="contact" className="relative py-24 px-6 scroll-mt-20">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-mono text-indigo-400 mb-2">04 — Kontak</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Mari Berkolaborasi
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-10">
            Sedang mencari developer untuk tim atau proyek Anda? Saya terbuka untuk
            peluang kerja, freelance, maupun sekadar berdiskusi. Jangan ragu untuk
            menghubungi saya.
          </p>

          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25"
          >
            <FiMail className="text-lg" /> {contact.email}
          </a>

          <div className="flex items-center justify-center gap-5 mt-10 text-2xl text-white/50">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors hover:scale-110 transform duration-200"
                aria-label={s.label}
              >
                <s.icon />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/40">
        <p>
          © {new Date().getFullYear()} {profile.name}. Dibuat dengan Next.js &
          Tailwind CSS.
        </p>
        <p className="font-mono">Designed & Built with ❤️</p>
      </footer>
    </section>
  );
}
