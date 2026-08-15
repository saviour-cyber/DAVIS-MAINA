/**
 * Signal Architecture: an editorial sequence of product-thinking spans with systems, not templates, as the visual language.
 */
import { ArrowRight, ArrowUpRight, Braces, CircleDotDashed, Cpu, Layers3, MapPin, MousePointer2, Network, Palette, Server, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { Hero } from "@/components/Hero";
import { MagneticButton } from "@/components/MagneticButton";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { labItems, processSteps, services, skillGroups } from "@/data/content";
import { projects } from "@/data/projects";

const interestIcons = [Braces, Layers3, Cpu, Palette, Server, Network];

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="intro-section section-shell" aria-labelledby="intro-title">
        <Reveal className="intro-rail"><span>01</span><i /></Reveal>
        <Reveal className="intro-statement" delay={0.08}>
          <p className="eyebrow">The operating principle</p>
          <h2 id="intro-title">I like turning complicated problems into simple digital experiences.</h2>
        </Reveal>
        <Reveal className="intro-copy" delay={0.14}>
          <p>I&apos;m a software developer based in Nyeri, Kenya, focused on building practical digital products for businesses and organizations.</p>
          <p>My interests sit at the intersection of software engineering, product design, automation and infrastructure.</p>
          <a href="#work" className="inline-link">Explore selected work <ArrowRight size={16} aria-hidden="true" /></a>
        </Reveal>
      </section>

      <section id="work" className="work-section section-shell" aria-labelledby="work-title">
        <SectionHeading index="02" title="Selected work" description="A selection of digital products and systems I&apos;ve designed and built." />
        <div className="project-list">
          {projects.map((project, index) => <ProjectCard key={project.id} project={project} reverse={index % 2 === 1} priority={index === 0} />)}
        </div>
        <Reveal className="work-all-link"><Link href="/work">View all work <ArrowUpRight size={17} aria-hidden="true" /></Link></Reveal>
      </section>

      <section id="about" className="about-section section-shell" aria-labelledby="about-title">
        <SectionHeading index="03" title="About me" />
        <div className="about-layout">
          <Reveal className="about-portrait">
            <div className="portrait-glow" aria-hidden="true" /><div className="portrait-grid" aria-hidden="true" /><img src="/manus-storage/davis-portrait-cutout_5ea9f412.png" alt="Portrait of Davis Maina" loading="lazy" />
            <div className="portrait-label"><span className="system-pulse" /> Nyeri, Kenya</div>
          </Reveal>
          <Reveal className="about-content" delay={0.08}>
            <h2 id="about-title">I build technology with a purpose.</h2>
            <p>My work is driven by the practical question underneath the feature request: what needs to become clearer, faster, or more dependable for the people using the system?</p>
            <p>I work across the product surface and the technical foundations beneath it, bringing engineering, interface design, operations, and infrastructure into the same conversation.</p>
            <div className="identity-strip"><span>Software Developer</span><span>App Development</span><span>Nyeri, Kenya 🇰🇪</span></div>
          </Reveal>
        </div>
        <Reveal className="interest-list" delay={0.1}>
          {[
            "Software engineering", "SaaS", "Product development", "UI/UX", "Automation", "Infrastructure & networking",
          ].map((interest, index) => {
            const Icon = interestIcons[index];
            return <div key={interest}><Icon size={19} strokeWidth={1.6} aria-hidden="true" /><span>{interest}</span></div>;
          })}
        </Reveal>
      </section>

      <section className="toolbox-section section-shell" aria-labelledby="toolbox-title">
        <SectionHeading index="04" title="My toolbox" description="Tools that support the kinds of products and systems I build." />
        <div className="skill-grid" id="toolbox-title">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-group" key={group.title} delay={index * 0.035}>
              <p className="eyebrow">{String(index + 1).padStart(2, "0")} · {group.title}</p>
              <div>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className="services-section section-shell" aria-labelledby="services-title">
        <SectionHeading index="05" title="What I build" description="Product and engineering support for work that has to be useful after launch." />
        <div className="services-list" id="services-title">
          {services.map((service, index) => (
            <Reveal className="service-row" key={service.number} delay={index * 0.035}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ArrowUpRight size={19} aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="lab" className="lab-section" aria-labelledby="lab-title">
        <div className="section-shell">
          <SectionHeading index="06" title="KILI AI" description="An AI advisor designed to help farmers make clearer, more informed decisions." />
          <div className="lab-index" id="lab-title">
            {labItems.map((item, index) => (
              <Reveal className="lab-item" key={item.title} delay={index * 0.04}>
                <div className="lab-geometry"><CircleDotDashed size={23} aria-hidden="true" /><i /><i /></div>
                <span className="lab-code">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.category}</p>
                <span className="lab-status">In exploration</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section section-shell" aria-labelledby="process-title">
        <SectionHeading index="07" title="How I work" />
        <div className="process-list" id="process-title">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} className="process-step" delay={index * 0.045}>
              <span>{step.number}</span><i />
              <h3>{step.title}</h3><p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="contact-mesh" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="contact-inner section-shell">
          <Reveal><p className="eyebrow">08 · Contact</p><h2 id="contact-title">Have an idea?<br /><em>Let&apos;s build something useful.</em></h2></Reveal>
          <Reveal className="contact-side" delay={0.08}>
            <p>Bring the complex part. We&apos;ll make it workable.</p>
            <a className="contact-whatsapp" href="https://wa.me/254740879234?text=Hello%20Davis%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer">Start on WhatsApp <ArrowUpRight size={17} aria-hidden="true" /></a>
            <div className="contact-direct-links"><a href="tel:+254740879234">Call · 0740 879 234</a><a href="mailto:ndohadaviz@gmail.com">Email · ndohadaviz@gmail.com</a></div>
            <p className="contact-location"><MapPin size={16} aria-hidden="true" /> Nyeri, Kenya</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
