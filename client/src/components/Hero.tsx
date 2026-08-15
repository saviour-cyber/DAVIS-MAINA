/**
 * Signal Architecture: left-weighted positioning statement held against a custom systems visual.
 */
import { ArrowDown, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const words = ["IT Technician", "& Software Developer"];

  return (
    <section id="top" className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.23, 1, 0.32, 1] }} className="availability"><span /> Available for select projects</motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduceMotion ? 0 : 0.08, duration: reduceMotion ? 0 : 0.45 }} className="hero-kicker">Davis Maina <i /> 2026 Portfolio</motion.p>
        <h1 id="hero-title">
          <span>Davis Maina</span>
          {words.map((word, index) => (
            <motion.em key={word} initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.14 + index * 0.07, duration: reduceMotion ? 0 : 0.62, ease: [0.23, 1, 0.32, 1] }}>{word}</motion.em>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.3, duration: reduceMotion ? 0 : 0.5 }} className="hero-description">I design and build modern web applications, SaaS platforms and digital systems that solve real-world problems.</motion.p>
        <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.37, duration: reduceMotion ? 0 : 0.45 }} className="hero-actions">
          <MagneticButton href="#work">View My Work</MagneticButton>
          <MagneticButton href="#contact" variant="quiet">Let&apos;s Work Together</MagneticButton>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduceMotion ? 0 : 0.45, duration: reduceMotion ? 0 : 0.5 }} className="hero-meta">
          <span>Full-Stack Development</span><span>SaaS</span><span>PWA</span><span>UI/UX</span>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: reduceMotion ? 0 : 0.24, duration: reduceMotion ? 0 : 0.8, ease: [0.23, 1, 0.32, 1] }} className="hero-system" aria-label="Abstract visualisation of connected web, API, database, cloud, payments, and AI systems">
        <img src="/manus-storage/daviz-hero-system_ad980d1d.png" alt="Abstract digital systems map" fetchPriority="high" />
        <div className="hero-system-caption"><span className="system-pulse" /> Product systems, connected</div>
        <div className="hero-system-location"><MapPin size={15} aria-hidden="true" /> Nyeri, Kenya</div>
      </motion.div>
      <a href="#work" className="hero-scroll" aria-label="Scroll to selected work"><ArrowDown size={17} /><span>Scroll to explore</span></a>
    </section>
  );
}
