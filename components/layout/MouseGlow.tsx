"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { motion } from "framer-motion";

export default function MouseGlow() {
  const { x, y } = useMousePosition();

  return (
    <motion.div
      className="mouse-glow hidden lg:block"
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 80, damping: 25, mass: 0.5 }}
    />
  );
}
