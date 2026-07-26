"use client";

import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode, useRef } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "violet" | "cyan" | "mixed";
}

export default function GlowCard({
  children,
  className,
  glowColor = "mixed",
}: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 30 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-3deg", "3deg"]);

  const glowX = useTransform(springX, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(springY, [-0.5, 0.5], ["0%", "100%"]);

  const glowColors = {
    violet: "rgba(124, 58, 237, 0.15)",
    cyan: "rgba(6, 182, 212, 0.15)",
    mixed: "rgba(124, 58, 237, 0.1)",
  };

  const background = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, ${glowColors[glowColor]}, transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative rounded-2xl overflow-hidden glass gradient-border transition-shadow duration-300",
        "hover:shadow-[0_0_40px_rgba(124,58,237,0.2)]",
        className
      )}
    >
      {/* Inner glow on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 pointer-events-none transition-opacity duration-300"
        style={{ background }}
        whileHover={{ opacity: 1 }}
      />
      {children}
    </motion.div>
  );
}
