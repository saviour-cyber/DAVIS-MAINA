/**
 * Signal Architecture: a compact, technical navigation that expands into an accessible mobile index.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MagneticButton } from "./MagneticButton";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Lab", href: "/#lab" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 18);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="/#top" className="brand-lockup" aria-label="Davis Maina, return home">
          <img className="brand-logo-full" src="/manus-storage/davis-maina-logo_74205c94.png" alt="Davis Maina" />
        </a>
        <div className="desktop-nav">
          {navItems.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
        </div>
        <div className="nav-actions">
          <MagneticButton className="desktop-talk" href="/#contact" variant="quiet">Let&apos;s Talk</MagneticButton>
          <button className="mobile-menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="mobile-menu-inner">
              <p className="eyebrow">Navigate</p>
              <div className="mobile-links">
                {navItems.map((item, index) => (
                  <motion.a key={item.label} href={item.href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: reduceMotion ? 0 : -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduceMotion ? 0 : 0.06 + index * 0.045, duration: reduceMotion ? 0 : 0.32 }}>
                    <span>0{index + 1}</span>{item.label}
                  </motion.a>
                ))}
              </div>
              <MagneticButton href="/#contact" onClick={() => setOpen(false)} className="mobile-talk">Let&apos;s Talk</MagneticButton>
              <p className="mobile-menu-foot">Available for selected projects · Nyeri, Kenya</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
