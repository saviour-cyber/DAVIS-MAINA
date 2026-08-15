/** Signal Architecture: application bootstrap plus the supplied Davis Maina logo for browser identity. */
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.type = "image/png";
favicon.href = "/manus-storage/davis-maina-logo_74205c94.png";
document.head.appendChild(favicon);

const canonical = document.createElement("link");
canonical.rel = "canonical";
canonical.href = `${window.location.origin}${window.location.pathname}`;
document.head.appendChild(canonical);

createRoot(document.getElementById("root")!).render(<App />);
