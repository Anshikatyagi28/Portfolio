"use client";

import { motion, useInView, useAnimation, Variants } from "framer-motion";
import { useRef, useEffect, ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  amount?: number;
}

const defaultVariants: Variants = {
  hidden:  { opacity: 0, y: 40, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)" },
};

export default function AnimatedSection({
  children,
  className,
  variants = defaultVariants,
  delay = 0,
  amount = 0.15,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { amount, once: false });

  useEffect(() => {
    if (isInView) {
      controls.start({
        ...(variants.visible as object),
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
      });
    } else {
      controls.start({
        ...(variants.hidden as object),
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      });
    }
  }, [isInView, controls, variants, delay]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
