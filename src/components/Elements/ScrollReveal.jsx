import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SELECTORS = "[data-reveal]";

export default function ScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            const target = entry.target;
            setTimeout(() => {
              target.style.transitionDelay = "";
            }, 1200);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    // wait for the routed page to mount, then observe its blocks
    const timer = setTimeout(() => {
      document.querySelectorAll(SELECTORS).forEach((el, i) => {
        if (el.classList.contains("in-view")) return;
        el.classList.add("reveal");
        el.style.transitionDelay = `${(Number(el.dataset.reveal) || i % 3) * 90}ms`;
        observer.observe(el);
      });
    }, 50);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [location.pathname]);

  return null;
}
