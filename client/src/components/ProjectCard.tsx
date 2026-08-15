/**
 * Signal Architecture: alternating editorial work span, not a generic card-grid unit.
 */
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ project, reverse = false, priority = false }: { project: Project; reverse?: boolean; priority?: boolean }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article className={`project-card ${reverse ? "project-card-reverse" : ""}`} initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: reduceMotion ? 0 : 0.62, ease: [0.23, 1, 0.32, 1] }}>
      <div className="project-card-visual"><ProjectVisual project={project} priority={priority} /></div>
      <div className="project-card-copy">
        <div className="project-serial"><span>{project.number}</span><i /></div>
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        <div className="project-tags" aria-label={`Technologies for ${project.title}`}>{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
        <Link className="case-study-link" href={`/work/${project.slug}`}>View Case Study <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </motion.article>
  );
}
