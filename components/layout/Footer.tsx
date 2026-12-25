"use client";

import { motion } from "framer-motion";
import { ArrowUp, Shield, Github, Linkedin, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "@/constants";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/06 pt-16 pb-8">
      {/* Glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
                <Shield size={16} className="text-white" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                Anshika<span className="gradient-text">.</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              MERN Stack Developer | BCA Graduate, Pursuing MCA. Passionate about building
              clean, full-stack web applications.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Navigation</h3>
            <ul className="space-y-2">
              {["About", "Skills", "Projects", "Experience", "Services", "Contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const el = document.getElementById(item.toLowerCase());
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm text-muted-foreground hover:text-violet-300 transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((link) => {
                const Icon = iconMap[link.icon as keyof typeof iconMap];
                return (
                  <motion.a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-lg glass border border-white/08 flex items-center justify-center text-muted-foreground hover:text-violet-300 hover:border-violet-500/30 transition-colors"
                    aria-label={link.platform}
                  >
                    <Icon size={16} />
                  </motion.a>
                );
              })}
            </div>
            <p className="text-muted-foreground text-sm mt-4">
              📍 India
            </p>
            <a
                href="mailto:anshikatyagi2803@gmail.com"
                className="text-muted-foreground text-sm hover:text-violet-300 transition-colors"
              >
                ✉️ anshikatyagi2803@gmail.com
              </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/06">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Anshika Tyagi
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-violet-300 transition-colors"
          >
            Back to top <ArrowUp size={12} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
