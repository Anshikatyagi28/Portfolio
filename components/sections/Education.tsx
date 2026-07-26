"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import { educations } from "@/data/education";

function EduCard({ edu, i }: { edu: typeof educations[0]; i: number }) {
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
        hidden:  { opacity: 0, y: 40, filter: "blur(4px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      <GlowCard className="p-6 h-full flex flex-col">
        <div className="w-12 h-12 rounded-2xl bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-2xl mb-4">
          {edu.logo}
        </div>
        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 mb-3">
          {edu.period}
        </span>
        <p className="text-violet-300 text-sm font-medium mb-1">{edu.degree}</p>
        <p className="text-xs text-muted-foreground mb-4">{edu.field}</p>
        <p className="text-xs text-muted-foreground leading-relaxed flex-1">{edu.description}</p>
      </GlowCard>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" className="section-padding pt-0">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Background"
          description="The academic foundation behind my development journey."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educations.map((edu, i) => <EduCard key={edu.id} edu={edu} i={i} />)}
        </div>
      </div>
    </section>
  );
}
