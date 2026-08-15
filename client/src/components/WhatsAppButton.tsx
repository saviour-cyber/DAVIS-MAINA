/** Signal Architecture: a fixed hanging communication control that exposes a direct WhatsApp channel. */
import { MessageCircle } from "lucide-react";

const whatsappHref = "https://wa.me/254740879234?text=Hello%20Davis%2C%20I%20would%20like%20to%20discuss%20a%20project.";

export function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Davis Maina on WhatsApp" style={{backgroundColor: '#3aee67'}}
    >
      <MessageCircle size={22} strokeWidth={2} aria-hidden="true" />
      <span className="whatsapp-float-copy"><strong>WhatsApp</strong><small>Chat with Davis</small></span>
    </a>
  );
}
