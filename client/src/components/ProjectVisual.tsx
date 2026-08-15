/**
 * Signal Architecture: honest project visual treatment that distinguishes illustrative studies from verified captures.
 */
import { Layers3 } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.image) {
    return (
      <figure className="project-visual project-visual-image">
        <img src={project.image} alt={`Illustrative interface study for ${project.title}`} loading={priority ? "eager" : "lazy"} />
        <figcaption>{project.visualNote}</figcaption>
      </figure>
    );
  }

  return (
    <figure className="project-visual project-visual-blueprint" aria-label={`Farm operations concept interface study for ${project.title}`}>
      <div className="blueprint-grid" />
      <div className="blueprint-window blueprint-window-large"><span /><span /><span /><span /></div>
      <div className="blueprint-window blueprint-window-small"><span /><span /><span /></div>
      <div className="field-map" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      <div className="blueprint-label"><Layers3 size={18} aria-hidden="true" /><span>Field operations concept</span></div>
      <figcaption>{project.visualNote}</figcaption>
    </figure>
  );
}
