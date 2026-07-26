"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  href?: string;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  loading?: boolean;
  download?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
  href,
  className,
  disabled,
  type = "button",
  icon,
  iconPosition = "right",
  loading,
  download,
}: ButtonProps) {
  const sizes = {
    sm: "px-4 py-2 text-sm gap-1.5",
    md: "px-6 py-3 text-sm gap-2",
    lg: "px-8 py-4 text-base gap-2.5",
  };

  const variants = {
    primary:
      "bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-500 hover:to-violet-400 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]",
    secondary:
      "bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]",
    ghost: "bg-transparent hover:bg-white/5 text-foreground border border-white/10 hover:border-white/20",
    outline:
      "bg-transparent border border-violet-500/50 text-violet-300 hover:bg-violet-500/10 hover:border-violet-400 hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]",
  };

  const content = (
    <>
      {loading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {icon && iconPosition === "left" && icon}
          {children}
          {icon && iconPosition === "right" && icon}
        </>
      )}
    </>
  );

  const motionProps = {
    whileHover: { scale: disabled || loading ? 1 : 1.02 },
    whileTap: { scale: disabled || loading ? 1 : 0.97 },
    className: cn(
      "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 cursor-pointer",
      sizes[size],
      variants[variant],
      disabled && "opacity-50 cursor-not-allowed",
      className
    ),
  };

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        target={download ? "_self" : "_blank"}
        rel="noopener noreferrer"
        download={download}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...motionProps}
      onClick={onClick}
      disabled={disabled || loading}
      type={type}
    >
      {content}
    </motion.button>
  );
}
