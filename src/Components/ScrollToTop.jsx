import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToElement, scrollToY } from "../lib/smoothScroll";

/** On route change: jump to top, or smooth-scroll to #hash target if present. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let tries = 0;
      // Lazy routes may not have rendered yet — retry briefly.
      const find = () => {
        const el = document.getElementById(id);
        if (el) {
          scrollToElement(el);
        } else if (tries++ < 20) {
          timer = setTimeout(find, 100);
        }
      };
      let timer = setTimeout(find, 60);
      return () => clearTimeout(timer);
    }
    scrollToY(0, { immediate: true });
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;
