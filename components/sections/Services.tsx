"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import { services } from "@/data/services";

function ServiceCard({ service, i }: { service: typeof services[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { amount: 0.2, once: false });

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
        hidden:  { opacity: 0, y: 40, scale: 0.96, filter: "blur(4px)" },
        visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      <GlowCard className="p-6 h-full flex flex-col group">
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300`} style={{ opacity: 0.85 }}>
          {service.icon}
        </div>
        <h3 className="font-display text-base font-semibold text-foreground mb-3 group-hover:text-violet-300 transition-colors">{service.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{service.description}</p>
        <ul className="space-y-2 pt-4 border-t border-white/06">
          {service.features.map((feat) => (
            <li key={feat} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Check size={12} className="text-violet-400 flex-shrink-0" />{feat}
            </li>
          ))}
        </ul>
      </GlowCard>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Services"
          title="What I can do"
          highlight="for you"
          description="From frontend interfaces to full-stack builds — here's how I can help."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => <ServiceCard key={service.id} service={service} i={i} />)}
        </div>
      </div>
    </section>
  );
}
