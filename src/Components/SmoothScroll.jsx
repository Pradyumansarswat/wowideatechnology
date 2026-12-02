import { useEffect } from "react";
import { startSmoothScroll, stopSmoothScroll } from "../lib/smoothScroll";

/** Mounts inertia smooth scrolling for the whole app. Renders nothing. */
export default function SmoothScroll() {
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);
  return null;
}
