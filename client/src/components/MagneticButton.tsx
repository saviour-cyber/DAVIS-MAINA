/**
 * Signal Architecture: optional desktop-only magnetic drift that remains static for touch and reduced motion.
 */
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type AnchorHTMLAttributes, type PropsWithChildren } from "react";

type MagneticButtonProps = PropsWithChildren<AnchorHTMLAttributes<HTMLAnchorElement>> & {
  variant?: "primary" | "quiet";
  arrow?: boolean;
};

export function MagneticButton({ children, className = "", variant = "primary", arrow = true, onMouseMove, onMouseLeave, ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [magnetic, setMagnetic] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setMagnetic(motionQuery.matches && pointerQuery.matches);
    update();
    motionQuery.addEventListener("change", update);
    pointerQuery.addEventListener("change", update);
    return () => {
      motionQuery.removeEventListener("change", update);
      pointerQuery.removeEventListener("change", update);
    };
  }, []);

  const handleMove: AnchorHTMLAttributes<HTMLAnchorElement>["onMouseMove"] = (event) => {
    if (magnetic && ref.current) {
      const box = ref.current.getBoundingClientRect();
      const x = (event.clientX - box.left - box.width / 2) * 0.12;
      const y = (event.clientY - box.top - box.height / 2) * 0.12;
      ref.current.style.setProperty("--magnetic-x", `${x}px`);
      ref.current.style.setProperty("--magnetic-y", `${y}px`);
    }
    onMouseMove?.(event);
  };

  const handleLeave: AnchorHTMLAttributes<HTMLAnchorElement>["onMouseLeave"] = (event) => {
    ref.current?.style.setProperty("--magnetic-x", "0px");
    ref.current?.style.setProperty("--magnetic-y", "0px");
    onMouseLeave?.(event);
  };

  return (
    <a ref={ref} className={`magnetic-button magnetic-button-${variant} ${className}`} onMouseMove={handleMove} onMouseLeave={handleLeave} {...props}>
      <span>{children}</span>{arrow ? <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} /> : null}
    </a>
  );
}
