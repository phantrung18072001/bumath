import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

if (import.meta.env.PROD && import.meta.env.VITE_SENTRY_DSN) {
  void import("./lib/monitoring/sentry").then(({ initMonitoring }) => {
    initMonitoring();
  });
}

createRoot(document.getElementById("root")!).render(<App />);
