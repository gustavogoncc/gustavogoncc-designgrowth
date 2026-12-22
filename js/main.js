import { initNavigation } from "./navigation.js";
import { initTheme } from "./theme-controller.js";
import { initTransitions } from "./transitions.js";
import { initInteractions } from "./interactions.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initTheme();
  initTransitions();
  initInteractions();

  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
});
