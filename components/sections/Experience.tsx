"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import { experiences } from "@/data/experience";
import { fadeInLeft, fadeInRight } from "@/lib/animations";

function TimelineItem({ exp, i }: { exp: typeof experiences[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { amount: 0.25, once: false });

  useEffect(() => {
    if (isInView) controls.start("visible");
    else controls.start("hidden");
  }, [isInView, controls]);

  const isLeft = i % 2 === 0;

  return (
    <div className="relative" ref={ref}>
      {/* Timeline dot */}
      <motion.div
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full glass border-2 border-violet-500/60 flex items-center justify-center z-10"
      >
        <span className="text-sm">{exp.logo}</span>
      </motion.div>

      <motion.div
        animate={controls}
        initial="hidden"
        variants={isLeft ? fadeInLeft : fadeInRight}
        className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] ${isLeft ? "md:mr-auto md:pr-6" : "md:ml-auto md:pl-6"}`}
      >
        <GlowCard className="p-6">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="font-display text-base font-semibold text-foreground">{exp.role}</h3>
              <p className="text-violet-300 text-sm font-medium">{exp.company}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="text-xs font-mono text-muted-foreground bg-white/05 px-2 py-1 rounded-lg block mb-1">{exp.period}</span>
              <span className="text-xs text-muted-foreground">{exp.location}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{exp.description}</p>
          <ul className="space-y-2">
            {exp.achievements.map((a, j) => (
              <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground">
                <CheckCircle2 size={13} className="text-violet-400 mt-0.5 flex-shrink-0" />
                {a}
              </li>
            ))}
          </ul>
        </GlowCard>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Experience"
          title="My professional"
          highlight="journey"
          description="My growth as a developer — through projects, learning, and hands-on practice."
        />
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-violet-500/40 to-transparent" />
          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <TimelineItem key={exp.id} exp={exp} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
