"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Mail, MapPin, Github, Linkedin, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import Button from "@/components/ui/Button";
import { fadeInLeft, fadeInRight } from "@/lib/animations";
import { SOCIAL_LINKS } from "@/constants";

const schema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters"),
  email:   z.string().email("Please enter a valid email"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});
type FormData = z.infer<typeof schema>;

const iconMap = { github: Github, linkedin: Linkedin, mail: Mail };

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const leftControls = useAnimation();
  const rightControls = useAnimation();
  const leftInView = useInView(leftRef, { amount: 0.2, once: false });
  const rightInView = useInView(rightRef, { amount: 0.2, once: false });

  useEffect(() => {
    if (leftInView) leftControls.start("visible");
    else leftControls.start("hidden");
  }, [leftInView, leftControls]);

  useEffect(() => {
    if (rightInView) rightControls.start("visible");
    else rightControls.start("hidden");
  }, [rightInView, rightControls]);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Form data:", data);
    setStatus("success");
    reset();
    setTimeout(() => setStatus("idle"), 4000);
  };

  const inputClass = "w-full px-4 py-3 rounded-xl glass border border-white/08 text-sm text-foreground placeholder:text-muted-foreground bg-transparent focus:outline-none focus:border-violet-500/50 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.1)] transition-all duration-200";

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work"
          highlight="together"
          description="Looking to hire a fresher developer or have a project in mind? I'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left info panel */}
          <motion.div ref={leftRef} animate={leftControls} initial="hidden" variants={fadeInLeft} className="lg:col-span-2 space-y-5">
            <GlowCard className="p-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-5">Get in touch</h3>
              <div className="space-y-4 mb-6">
                {[
                  { icon: Mail,   label: "Email",    value: "anshikatyagi2803@gmail.com", href: "mailto:anshikatyagi2803@gmail.com" },
                  { icon: MapPin, label: "Location", value: "India",                      href: "#" },
                ].map((item) => (
                  <a key={item.label} href={item.href} className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-violet-500/20 transition-colors">
                      <item.icon size={16} className="text-violet-400" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">{item.label}</div>
                      <div className="text-sm text-foreground group-hover:text-violet-300 transition-colors">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/08 border border-emerald-500/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                <span className="text-xs text-emerald-300">Open to fresher opportunities & internships</span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-3 font-mono uppercase tracking-wider">Social</p>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map((link) => {
                    const Icon = iconMap[link.icon as keyof typeof iconMap];
                    return (
                      <motion.a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer"
                        whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }}
                        className="w-9 h-9 rounded-xl glass border border-white/08 flex items-center justify-center text-muted-foreground hover:text-violet-300 hover:border-violet-500/30 transition-colors"
                        aria-label={link.platform}>
                        <Icon size={15} />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </GlowCard>
            <GlowCard className="p-5 flex items-center gap-4">
              <div className="text-3xl">⚡</div>
              <div>
                <div className="text-sm font-medium text-foreground">Fast Response</div>
                <div className="text-xs text-muted-foreground">Usually reply within 24 hours</div>
              </div>
            </GlowCard>
          </motion.div>

          {/* Right form */}
          <motion.div ref={rightRef} animate={rightControls} initial="hidden" variants={fadeInRight} className="lg:col-span-3">
            <GlowCard className="p-8">
              {status === "success" ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 size={32} className="text-emerald-400" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">Message sent!</h3>
                  <p className="text-muted-foreground text-sm max-w-xs">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-2">Your Name</label>
                      <input {...register("name")} placeholder="Riya Singh" className={inputClass} />
                      {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-2">Email Address</label>
                      <input {...register("email")} type="email" placeholder="riya@company.com" className={inputClass} />
                      {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-2">Subject</label>
                    <input {...register("subject")} placeholder="Frontend internship opportunity" className={inputClass} />
                    {errors.subject && <p className="text-xs text-red-400 mt-1">{errors.subject.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-2">Message</label>
                    <textarea {...register("message")} rows={5} placeholder="Tell me about your project or what you need help with..." className={`${inputClass} resize-none`} />
                    {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="w-full" loading={status === "loading"} icon={<Send size={16} />} iconPosition="right">
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </Button>
                  {status === "error" && (
                    <p className="text-xs text-red-400 text-center">
                      Something went wrong. Please try again or{" "}
                      <a href="mailto:anshikatyagi2803@gmail.com" className="text-violet-400 underline hover:text-violet-300">email directly</a>.
                    </p>
                  )}
                </form>
              )}
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
