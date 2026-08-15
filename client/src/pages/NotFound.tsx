/** Signal Architecture: a calm, navigable error state within the shared portfolio shell. */
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page section-shell">
      <p className="eyebrow">404 · Signal lost</p>
      <h1>Nothing is routed here.</h1>
      <p>The page may have moved, or the address may be incomplete. Return to the portfolio index to continue exploring the work.</p>
      <Link href="/" className="magnetic-button magnetic-button-primary" style={{ marginTop: 28 }}><ArrowLeft size={16} aria-hidden="true" /> Return home</Link>
    </main>
  );
}
