import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { captureInitialHtml } from "./lib/initialHtml";
import { startInitialSchemaDedupe } from "./lib/dedupeInitialSchema";
import { InitialHtmlErrorBoundary } from "./components/InitialHtmlFallback";

const rootEl = document.getElementById("root")!;
// Remove server-injected H1 (from Netlify edge function) before React renders,
// so crawlers that execute JS don't see two identical H1s on the page.
rootEl.querySelectorAll(":scope > h1").forEach((el) => el.remove());
captureInitialHtml(rootEl);
startInitialSchemaDedupe();
createRoot(rootEl).render(<InitialHtmlErrorBoundary><App /></InitialHtmlErrorBoundary>);
