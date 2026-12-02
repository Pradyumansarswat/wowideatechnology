
import { useEffect, useRef } from "react";
import "./Reveal.css";

function Reveal({
  children,
  delay = 0,
  duration = 800,
  direction = "up",
  distance = 35,
  once = true,
  threshold = 0.15,
}) {
  const revealRef = useRef(null);

  useEffect(() => {
    const element = revealRef.current;

    if (!element) return;

    // No IntersectionObserver (very old browsers): just show the content
    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("show");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("show");

          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          element.classList.remove("show");
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [once, threshold]);

  return (
    <div
      ref={revealRef}
      className={`reveal reveal-${direction}`}
      style={{
        "--delay": `${delay}ms`,
        "--duration": `${duration}ms`,
        "--distance": `${distance}px`,
      }}
    >
      {children}
    </div>
  );
}

export default Reveal;
