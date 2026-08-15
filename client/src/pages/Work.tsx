/**
 * Signal Architecture: a focused index route that gives every case study an editorial entry point.
 */
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";

export default function Work() {
  return (
    <main className="work-index-page section-shell">
      <Reveal className="page-lead">
        <p className="eyebrow">Work index · 2026</p>
        <h1>Digital products built around real operations.</h1>
        <p>A selection of platforms and systems approached as product case studies rather than a gallery of disconnected screens.</p>
      </Reveal>
      <div className="project-list">{projects.map((project, index) => <ProjectCard key={project.id} project={project} reverse={index % 2 === 1} priority={index === 0} />)}</div>
    </main>
  );
}
