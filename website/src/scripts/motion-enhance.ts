import { animate, inView, stagger } from "motion";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce) {
  inView(
    "[data-reveal]",
    (element) => {
      animate(
        element,
        { opacity: [0, 1], y: [28, 0] },
        { duration: 0.75, easing: [0.22, 1, 0.36, 1] },
      );
    },
    { amount: 0.22, margin: "0px 0px -10% 0px" },
  );

  inView(
    ".system-chain",
    (element) => {
      animate(
        element.querySelectorAll(".chain-item"),
        { opacity: [0, 1], y: [18, 0] },
        { duration: 0.55, delay: stagger(0.07), easing: [0.22, 1, 0.36, 1] },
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
