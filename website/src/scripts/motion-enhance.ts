import { animate, inView, stagger } from "motion";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce) {
  document.documentElement.classList.add("motion-ready");

  const progress = document.querySelector<HTMLElement>(".scroll-progress");
  const grain = document.querySelector<HTMLElement>(".grain");
  const hero = document.querySelector<HTMLElement>(".hero-grid");

  const updateScrollMotion = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const current = max > 0 ? window.scrollY / max : 0;

    if (progress) {
      progress.style.transform = `scaleX(${current})`;
    }

    const heroShift = Math.min(window.scrollY * 0.08, 42);
    if (hero) {
      hero.style.transform = `translate3d(0, ${heroShift}px, 0)`;
    }

    if (grain) {
      grain.style.transform = `translate3d(0, ${Math.round(window.scrollY * -0.02)}px, 0)`;
    }
  };

  updateScrollMotion();
  window.addEventListener("scroll", updateScrollMotion, { passive: true });

  inView(
    ".hero",
    (element) => {
      animate(
        element.querySelectorAll(".eyebrow, h1, .lead, .hero-actions"),
        { y: [22, 0], filter: ["blur(8px)", "blur(0px)"] },
        { duration: 0.9, delay: stagger(0.12), easing: [0.22, 1, 0.36, 1] },
      );

      animate(
        element.querySelectorAll(".flow-node"),
        { x: [20, 0] },
        { duration: 0.72, delay: stagger(0.1, { start: 0.32 }), easing: [0.22, 1, 0.36, 1] },
      );
    },
    { amount: 0.3 },
  );

  inView(
    "[data-reveal]",
    (element) => {
      animate(
        element,
        { y: [24, 0], filter: ["blur(6px)", "blur(0px)"] },
        { duration: 0.82, easing: [0.22, 1, 0.36, 1] },
      );
    },
    { amount: 0.22, margin: "0px 0px -10% 0px" },
  );

  inView(
    ".system-chain",
    (element) => {
      animate(
        element.querySelectorAll(".chain-item"),
        { y: [22, 0] },
        { duration: 0.62, delay: stagger(0.08), easing: [0.22, 1, 0.36, 1] },
      );
    },
    { amount: 0.3 },
  );

  inView(
    ".line-drawing",
    (element) => {
      animate(
        element.querySelectorAll(".line-progress"),
        { transform: ["scaleX(0)", "scaleX(1)"] },
        { duration: 1.2, delay: stagger(0.15), easing: [0.22, 1, 0.36, 1] },
      );
    },
    { amount: 0.35 },
  );
}
