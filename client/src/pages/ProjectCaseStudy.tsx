/**
 * Signal Architecture: reusable case-study narrative where context and systems matter as much as the visual layer.
 */
import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Layers3 } from "lucide-react";
import { Link, useRoute } from "wouter";
import { MagneticButton } from "@/components/MagneticButton";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { getNextProject, getProject } from "@/data/projects";
import NotFound from "./NotFound";

export default function ProjectCaseStudy() {
  const [, params] = useRoute("/work/:slug");
  const project = getProject(params?.slug ?? "");

  useEffect(() => {
    if (project) document.title = `${project.title} — Davis Maina`;
    return () => { document.title = "Davis Maina — Software Developer & Digital Product Builder"; };
  }, [project]);

  if (!project) return <NotFound />;
  const nextProject = getNextProject(project.slug);

  return (
    <main className="case-study-page">
      <section className="case-hero section-shell">
        <Link className="back-link" href="/work"><ArrowLeft size={16} aria-hidden="true" /> Back to work</Link>
        <div className="case-hero-grid">
          <Reveal className="case-hero-copy">
            <div className="project-serial"><span>{project.number}</span><i /></div>
            <p className="eyebrow">{project.category}</p>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <div className="project-tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
          </Reveal>
          <Reveal className="case-hero-visual" delay={0.1}><ProjectVisual project={project} priority /></Reveal>
        </div>
      </section>

      <section className="case-overview section-shell">
        <Reveal className="overview-intro"><p className="eyebrow">Overview</p><h2>{project.shortDescription}</h2></Reveal>
        <Reveal className="overview-meta" delay={0.08}><span>Project type</span><strong>{project.category}</strong><span>Case-study mode</span><strong>Product and interface study</strong><span>Visual language</span><strong>Operational surface</strong></Reveal>
      </section>

      <section className="case-narrative section-shell">
        <SectionHeading index="01" title="The problem" />
        <Reveal className="case-prose"><p>{project.problem}</p></Reveal>
        <SectionHeading index="02" title="The approach" />
        <Reveal className="case-prose"><p>{project.approach}</p></Reveal>
        <SectionHeading index="03" title="The solution" />
        <Reveal className="case-prose"><p>{project.solution}</p></Reveal>
      </section>

      <section className="case-features section-shell">
        <SectionHeading index="04" title="Key features" />
        <div className="feature-grid">
          {project.features.map((feature, index) => <Reveal key={feature} className="feature-item" delay={index * 0.04}><Check size={18} aria-hidden="true" /><span>{feature}</span></Reveal>)}
        </div>
      </section>

      <section className="case-technology section-shell">
        <div className="tech-architecture">
          <Reveal><p className="eyebrow">Technology</p><h2>Chosen for the shape of the problem.</h2><div className="project-tags project-tags-large">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></Reveal>
          <Reveal className="architecture-list" delay={0.08}><p className="eyebrow">Architecture</p>{project.architecture.map((item, index) => <div key={item}><span>0{index + 1}</span><i /><p>{item}</p></div>)}</Reveal>
        </div>
      </section>

      <section className="case-gallery section-shell">
        <SectionHeading index="05" title="Product view" description={project.visualNote} />
        <Reveal className="case-gallery-frame"><ProjectVisual project={project} /></Reveal>
      </section>

      <section className="case-process section-shell">
        <Reveal><p className="eyebrow">Development process</p><h2>From operational context to a usable product surface.</h2></Reveal>
        <Reveal className="case-process-flow" delay={0.08}><div><span>01</span><p>Understand the operating constraints.</p></div><div><span>02</span><p>Map information, workflows, and interface priorities.</p></div><div><span>03</span><p>Build, validate, and refine the system with real use in mind.</p></div></Reveal>
      </section>

      <section className="case-result section-shell">
        <Reveal><p className="eyebrow">The result</p><h2>{project.results}</h2><div className="result-note"><Layers3 size={19} aria-hidden="true" /><span>This case study focuses on the product direction, interface thinking, and operational workflow it is designed to support.</span></div></Reveal>
      </section>

      <section className="next-project section-shell">
        <p className="eyebrow">Next project</p>
        <Link href={`/work/${nextProject.slug}`}><span>{nextProject.number}</span><strong>{nextProject.title}</strong><ArrowRight size={28} aria-hidden="true" /></Link>
        <MagneticButton href="/#contact" variant="quiet">Discuss a project</MagneticButton>
      </section>
    </main>
  );
}
