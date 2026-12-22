export function initInteractions() {
  // Smooth in-page navigation with a reduced-motion fallback.
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", targetId);
    });
  });

  // Make external links explicit for keyboard and assistive technology.
  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    if (!link.getAttribute("aria-label")) {
      const label = link.textContent.trim().replace(/\s+/g, " ");
      if (label) link.setAttribute("aria-label", `${label} (abre em nova aba)`);
    }
  });
}
