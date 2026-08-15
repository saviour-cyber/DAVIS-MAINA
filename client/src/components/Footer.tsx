/**
 * Signal Architecture: restrained closing panel with unverified social endpoints intentionally labelled.
 */
import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid section-shell">
        <div><a className="footer-brand" href="/#top" aria-label="Davis Maina, return home"><img className="footer-logo" src="/manus-storage/davis-maina-logo_74205c94.png" alt="Davis Maina Software Developer logo" /></a><p>Software Developer<br />IT Technician</p></div>
        <div className="footer-location">Nyeri, Kenya <span aria-hidden="true">🇰🇪</span></div>
        <div className="footer-links" aria-label="Contact details"><a href="tel:+254740879234">Call · 0740 879 234</a><a href="mailto:ndohadaviz@gmail.com">Email · ndohadaviz@gmail.com</a><a href="https://wa.me/254740879234" target="_blank" rel="noreferrer">WhatsApp · Davis Maina</a></div>
        <a href="/#top" className="back-top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
      <div className="footer-bottom section-shell"><span>© 2026 Davis Maina</span><span>All rights reserved.</span></div>
    </footer>
  );
}
