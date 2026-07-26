"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useAnimation, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { skills } from "@/data/skills";
import { SkillCategory } from "@/types";
import { cn } from "@/lib/utils";

const categories: SkillCategory[] = ["Frontend", "Backend", "Database", "Tools", "Languages"];

function SkillCard({ skill, i }: { skill: { name: string; level: number; icon: string; category: string }; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { amount: 0.3, once: false });

  useEffect(() => {
    if (isInView) controls.start("visible");
    else controls.start("hidden");
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={{
        hidden:  { opacity: 0, y: 30, filter: "blur(4px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      <GlowCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{skill.icon}</span>
            <span className="font-medium text-foreground text-sm">{skill.name}</span>
          </div>
          <span className="text-xs font-mono text-violet-300 tabular-nums">{skill.level}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/05 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
            transition={{ duration: 1, delay: i * 0.06 + 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full progress-bar"
            style={{ background: "linear-gradient(90deg, #7c3aed, #06b6d4)" }}
          />
        </div>
        <div className="mt-2 text-right">
          <span className="text-xs text-muted-foreground">
            {skill.level >= 85 ? "Expert" : skill.level >= 70 ? "Advanced" : "Intermediate"}
          </span>
        </div>
      </GlowCard>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState<SkillCategory>("Frontend");
  const filtered = skills.filter((s) => s.category === active);

  const tabRef = useRef<HTMLDivElement>(null);
  const tabControls = useAnimation();
  const tabInView = useInView(tabRef, { amount: 0.3, once: false });
  useEffect(() => {
    if (tabInView) tabControls.start("visible");
    else tabControls.start("hidden");
  }, [tabInView, tabControls]);

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Skills"
          title="Tech I work"
          highlight="with"
          description="From frontend interfaces to backend APIs — here's my current MERN stack toolkit."
        />

        {/* Category Tabs */}
        <motion.div
          ref={tabRef}
          animate={tabControls}
          initial="hidden"
          variants={staggerContainer}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              variants={fadeInUp}
              onClick={() => setActive(cat)}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
                active === cat
                  ? "bg-gradient-to-r from-violet-600 to-violet-500 text-white shadow-[0_0_20px_rgba(124,58,237,0.35)]"
                  : "glass border border-white/08 text-muted-foreground hover:text-foreground hover:border-white/15"
              )}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Skill Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} i={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
