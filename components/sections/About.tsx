"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import { fadeInLeft, fadeInRight, fadeInUp, staggerContainer } from "@/lib/animations";
import { useCounter } from "@/hooks/useCounter";
import { STATS } from "@/constants";

function useBidirectional(amount = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { amount, once: false });
  useEffect(() => {
    if (isInView) controls.start("visible");
    else controls.start("hidden");
  }, [isInView, controls]);
  return { ref, controls };
}

function StatCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCounter(value, 2000);
  return (
    <div ref={ref} className="text-center p-4">
      <div className="font-display text-3xl font-bold gradient-text mb-1">{count}{suffix}</div>
      <div className="text-xs text-muted-foreground font-medium">{label}</div>
    </div>
  );
}

export default function About() {
  const left = useBidirectional(0.2);
  const right = useBidirectional(0.2);

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="About Me"
          title="MERN Stack Developer &"
          highlight="BCA Graduate, Pursuing MCA"
          description="Turning ideas into clean, functional full-stack web applications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Bio */}
          <motion.div
            ref={left.ref}
            animate={left.controls}
            initial="hidden"
            variants={fadeInLeft}
          >
            <GlowCard className="p-8">
              <div className="space-y-5 text-muted-foreground leading-relaxed">
                <p>
                  I&apos;m a recent{" "}
                  <span className="text-violet-300 font-medium">BCA graduate</span>{" "}
                  currently pursuing MCA and an aspiring MERN Stack Developer with a strong passion for building
                  web applications that are clean, functional, and genuinely useful.
                </p>
                <p>
                  Through self-driven projects, I&apos;ve built hands-on experience with{" "}
                  <span className="text-cyan-300 font-medium">React, Node.js, Express, and MongoDB</span>{" "}
                  — covering everything from authentication flows and REST APIs to
                  responsive, animated frontends.
                </p>
                <p>
                  As a{" "}
                  <span className="text-violet-300 font-medium">fresher</span>, I&apos;m
                  eager to bring my curiosity, problem-solving mindset, and willingness
                  to learn into a team where I can grow as a developer and contribute
                  to real-world products.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-6">
                {["MERN Stack", "React.js", "Node.js", "MongoDB", "REST APIs", "BCA Graduate","Pursuing MCA"].map((tag) => (
                  <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
                    {tag}
                  </span>
                ))}
              </div>
            </GlowCard>
          </motion.div>

          {/* Right: Info cards */}
          <motion.div
            ref={right.ref}
            animate={right.controls}
            initial="hidden"
            variants={staggerContainer}
            className="space-y-4"
          >
            {[
              { icon: MapPin,        label: "Location",   value: "India",                              color: "text-rose-400",   bg: "bg-rose-500/10"   },
              { icon: GraduationCap, label: "Education",  value: "BCA Graduate",                       color: "text-amber-400",  bg: "bg-amber-500/10"  },
              { icon: Briefcase,     label: "Focus",      value: "MERN Stack, React, Node.js, MongoDB",color: "text-cyan-400",   bg: "bg-cyan-500/10"   },
              { icon: Star,          label: "Status",     value: "Fresher — Open to Opportunities",    color: "text-violet-400", bg: "bg-violet-500/10" },
            ].map((item) => (
              <motion.div key={item.label} variants={fadeInUp}>
                <GlowCard className="p-5 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
                    <item.icon size={18} className={item.color} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-mono mb-0.5">{item.label}</div>
                    <div className="text-sm font-medium text-foreground">{item.value}</div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}

            <motion.div variants={fadeInUp}>
              <GlowCard className="p-2">
                <div className="grid grid-cols-4 divide-x divide-white/06">
                  {STATS.map((stat) => <StatCard key={stat.label} {...stat} />)}
                </div>
              </GlowCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
