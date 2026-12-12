import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Production HTML is prerendered, so hydrate it. `vite dev` serves an empty
// root, which has nothing to hydrate.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
