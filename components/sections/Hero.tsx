"use client";

import { motion } from "framer-motion";
import { Download, Mail, Github, Linkedin, ChevronDown, Code2, Terminal } from "lucide-react";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { TYPED_STRINGS, SOCIAL_LINKS } from "@/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Button from "@/components/ui/Button";

const iconMap = { github: Github, linkedin: Linkedin, mail: Mail };

export default function Hero() {
  const typedText = useTypingEffect(TYPED_STRINGS, 80, 40, 2200);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
          style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }}
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] opacity-15"
          style={{ background: "radial-gradient(circle, #06b6d4, transparent)" }}
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full blur-[80px] opacity-10"
          style={{ background: "radial-gradient(circle, #a78bfa, transparent)" }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(124,58,237,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.3) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20"
        >
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Availability badge */}
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-emerald-300">Open to Fresher Opportunities</span>
            </motion.div>

            {/* Name */}
            <motion.div variants={fadeInUp} className="mb-3">
              <span className="text-sm font-mono text-muted-foreground tracking-widest uppercase">
                Hi, I&apos;m
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4"
            >
              Anshika
              <br />
              <span className="gradient-text">Tyagi</span>
            </motion.h1>

            {/* Typing Effect */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-3 justify-center lg:justify-start mb-6 h-10"
            >
              <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center">
                <Terminal size={16} className="text-violet-400" />
              </div>
              <span className="font-mono text-lg sm:text-xl text-violet-300 typing-cursor">
                {typedText}
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10"
            >
              BCA Graduate and, currently pursuing MCA,{" "}
              <span className="text-violet-300">MERN Stack Developer</span>{" "}
              passionate about building clean, responsive, and functional web
              applications. Eager to learn, grow, and contribute to real-world
              projects as a fresher.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10"
            >
              <Button
                href="#contact"
                variant="primary"
                size="lg"
                icon={<Mail size={18} />}
                iconPosition="left"
              >
                Get In Touch
              </Button>
              <Button
                href="/resume.pdf"
                variant="ghost"
                size="lg"
                icon={<Download size={18} />}
                iconPosition="left"
                download
              >
                Download CV
              </Button>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-3 justify-center lg:justify-start"
            >
              <span className="text-xs text-muted-foreground font-mono">FIND ME ON</span>
              <div className="w-8 h-px bg-white/10" />
              {SOCIAL_LINKS.map((link) => {
                const Icon = iconMap[link.icon as keyof typeof iconMap];
                return (
                  <motion.a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-9 h-9 rounded-xl glass border border-white/08 flex items-center justify-center text-muted-foreground hover:text-violet-300 hover:border-violet-500/30 transition-colors"
                    aria-label={link.platform}
                  >
                    <Icon size={16} />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          {/* Profile Visual */}
          <motion.div
            variants={fadeInUp}
            className="relative flex-shrink-0"
          >
            <ProfileOrb />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={16} className="text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function ProfileOrb() {
  return (
    <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
      {/* Outer rotating ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border border-dashed border-violet-500/20"
      />

      {/* Orbit dots */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <motion.div
          key={i}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
          style={{ transform: `rotate(${deg}deg)` }}
        >
          <div
            className="absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1 rounded-full"
            style={{ background: i % 2 === 0 ? "#7c3aed" : "#06b6d4", opacity: 0.7 }}
          />
        </motion.div>
      ))}

      {/* Inner glow ring */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-6 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.3), rgba(6,182,212,0.1), transparent)",
          boxShadow: "0 0 60px rgba(124,58,237,0.3), inset 0 0 40px rgba(6,182,212,0.1)",
        }}
      />

      {/* Center avatar */}
      <div className="absolute inset-10 rounded-full overflow-hidden glass border border-white/10">
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))",
          }}
        >
          {/* Avatar placeholder — replace with <Image /> if you have a photo */}
          <div className="flex flex-col items-center gap-2">
            <Code2 size={48} className="text-violet-300" />
            <span className="font-display font-bold text-white text-lg">AT</span>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 top-1/4 px-3 py-1.5 rounded-xl glass border border-violet-500/30 flex items-center gap-2"
      >
        <span className="text-base">⚛️</span>
        <span className="text-xs font-medium text-violet-300">React</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -left-4 bottom-1/3 px-3 py-1.5 rounded-xl glass border border-cyan-500/30 flex items-center gap-2"
      >
        <span className="text-base">🍃</span>
        <span className="text-xs font-medium text-cyan-300">MongoDB</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute -left-6 top-1/4 px-3 py-1.5 rounded-xl glass border border-emerald-500/30 flex items-center gap-2"
      >
        <span className="text-base">🎓</span>
        <span className="text-xs font-medium text-emerald-300">BCA</span>
      </motion.div>
    </div>
  );
}
