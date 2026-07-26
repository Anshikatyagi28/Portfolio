"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  centered?: boolean;
}

export default function SectionHeading({
  eyebrow, title, highlight, description, centered = true,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { amount: 0.4, once: false });

  useEffect(() => {
    if (isInView) controls.start("visible");
    else controls.start("hidden");
  }, [isInView, controls]);

  const fullTitle = highlight ? title.replace(highlight, "") : title;

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={{
        hidden:  { opacity: 0, y: 30, filter: "blur(4px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
      }}
      className={`mb-16 ${centered ? "text-center" : ""}`}
    >
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-widest uppercase text-violet-300 bg-violet-500/10 border border-violet-500/20 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
        {eyebrow}
      </span>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
        {fullTitle}
        {highlight && <span className="gradient-text"> {highlight}</span>}
      </h2>

      {description && (
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl leading-relaxed mx-auto">
          {description}
        </p>
      )}
    </motion.div>
  );
}
