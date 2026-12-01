import "./lib/theme";
import { createRoot } from "react-dom/client";
import App, { preloadSections } from "./App";
import { setupOffline } from "./lib/offline";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

setupOffline(preloadSections);
