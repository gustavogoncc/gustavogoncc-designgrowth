export function initTransitions() {
  const revealItems = [...document.querySelectorAll(".reveal-item")];
  if (!revealItems.length) return;

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });

  revealItems.forEach((item, index) => {
    if (index % 4 !== 0) item.dataset.delay = String(index % 4);
    observer.observe(item);
  });
}
