"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useAnimation, useInView } from "framer-motion";
import { ExternalLink, X, Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import { certificates } from "@/data/certificates";
import { Certificate } from "@/types";

function CertModal({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl glass-strong border border-white/10 overflow-hidden"
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-lg bg-white/05 hover:bg-white/10 flex items-center justify-center text-muted-foreground">
          <X size={16} />
        </button>
        <div className="h-40 bg-gradient-to-br from-violet-900/50 to-cyan-900/30 flex items-center justify-center">
          <Award size={64} className="text-violet-300 opacity-60" />
        </div>
        <div className="p-6">
          <h3 className="font-display text-xl font-bold text-foreground mb-1">{cert.title}</h3>
          <p className="text-xs text-muted-foreground mb-4">Issued {cert.date}</p>
          <div className="px-3 py-2 rounded-lg bg-white/04 border border-white/08 mb-5">
            <span className="text-xs text-muted-foreground">Credential ID: </span>
            <span className="text-xs font-mono text-cyan-300">{cert.credentialId}</span>
          </div>
          {cert.link !== "#" && (
            <a href={cert.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 justify-center w-full px-4 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-medium hover:bg-violet-500 transition-colors">
              <ExternalLink size={14} /> Verify Credential
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function CertCard({ cert, i, onClick }: { cert: Certificate; i: number; onClick: () => void }) {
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
        hidden:  { opacity: 0, y: 40, scale: 0.94, filter: "blur(4px)" },
        visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } },
      }}
      onClick={onClick}
      className="cursor-pointer group"
    >
      <GlowCard className="p-6 flex flex-col items-center text-center h-full">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600/30 to-cyan-600/20 border border-violet-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <Award size={28} className="text-violet-300" />
        </div>
        <h3 className="font-medium text-sm text-foreground mb-3 group-hover:text-violet-300 transition-colors leading-snug">{cert.title}</h3>
        <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-2 py-1 rounded-full border border-cyan-500/20">{cert.date}</span>
      </GlowCard>
    </motion.div>
  );
}

export default function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="section-padding pt-0">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Certificates"
          title="Credentials &"
          highlight="Achievements"
          description="Courses and credentials that strengthened my MERN stack foundation."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certificates.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} i={i} onClick={() => setSelected(cert)} />
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selected && <CertModal cert={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
