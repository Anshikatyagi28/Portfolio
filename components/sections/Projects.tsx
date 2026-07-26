"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { projects } from "@/data/projects";
import { Project } from "@/types";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

const allCategories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.div variants={fadeInUp} onClick={onClick} className="cursor-pointer group">
      <GlowCard className="h-full flex flex-col overflow-hidden">
        {/* Image / Visual */}
        <div className="relative h-44 overflow-hidden bg-gradient-to-br from-violet-900/30 to-cyan-900/20 flex items-center justify-center">
          <div className="text-6xl opacity-30 group-hover:opacity-50 transition-opacity duration-300">
            {project.category === "Backend" ? "⚙️" : project.category === "Full Stack" ? "🧩" : "💻"}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] to-transparent opacity-60" />
          {project.featured && (
            <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-medium">
              <Star size={10} fill="currentColor" /> Featured
            </div>
          )}
          <div className="absolute top-3 right-3">
            <Badge variant="violet">{project.year}</Badge>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col p-6">
          <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-violet-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
            {project.description}
          </p>

          {/* Actions */}
          <div className="flex gap-3">
            {project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg glass border border-violet-500/25 text-violet-300 hover:bg-violet-500/10 transition-all"
              >
                <ExternalLink size={13} /> Live
              </a>
            )}
          </div>
        </div>
      </GlowCard>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl glass-strong border border-white/10"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-lg bg-white/05 hover:bg-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={16} />
        </button>

        {/* Header visual */}
        <div className="h-48 bg-gradient-to-br from-violet-900/40 to-cyan-900/20 flex items-center justify-center relative">
          <div className="text-7xl opacity-40">
            {project.category === "Backend" ? "⚙️" : project.category === "Full Stack" ? "🧩" : "💻"}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] to-transparent" />
          {project.featured && (
            <div className="absolute bottom-4 left-6 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-300 text-sm font-medium">
              <Star size={12} fill="currentColor" /> Featured Project
            </div>
          )}
        </div>

        <div className="p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h2 className="font-display text-2xl font-bold text-foreground">{project.title}</h2>
            <Badge variant="violet">{project.year}</Badge>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6">{project.longDescription}</p>

          <div className="flex gap-3">
            {project.live !== "#" && (
              <Button href={project.live} variant="primary" icon={<ExternalLink size={16} />} iconPosition="left">
                Live Demo
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [search, setSearch] = useState("");

  const filtered = projects.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've"
          highlight="Built"
          description="A selection of MERN stack projects built to learn, practice, and showcase full-stack development skills."
        />

        {/* Filters */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="flex flex-col sm:flex-row gap-4 mb-10"
        >
          {/* Search */}
          <motion.div variants={fadeInUp} className="flex-1">
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl glass border border-white/08 text-sm text-foreground placeholder:text-muted-foreground bg-transparent focus:outline-none focus:border-violet-500/40 transition-colors"
            />
          </motion.div>

          {/* Category pills */}
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200",
                  activeCategory === cat
                    ? "bg-violet-600 text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                    : "glass border border-white/08 text-muted-foreground hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground py-16"
          >
            No projects match your search.
          </motion.p>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
