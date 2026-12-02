/**
 * Lightweight, dependency-free smooth scrolling (Lenis-style inertia).
 *
 * - Only intercepts mouse-wheel / trackpad on devices that have them (touch keeps native momentum).
 * - Never intercepts: ctrl+wheel (zoom), nested scrollable elements, [data-scroll-prevent],
 *   or when the page scroll is locked (modal / mobile menu sets body overflow hidden).
 * - Keyboard, scrollbar drag, and find-in-page keep working: native scroll events re-sync state.
 * - Disabled entirely for prefers-reduced-motion.
 */
const TAU = 0.1; // seconds — smaller = snappier, larger = floatier

let current = 0;
let target = 0;
let rafId = 0;
let lastT = 0;
let active = false;
let listeners = [];

const maxScroll = () =>
  Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

const clamp = (v) => Math.min(Math.max(v, 0), maxScroll());

const isLocked = () => getComputedStyle(document.body).overflow === "hidden";

function canScrollInside(el, dy) {
  for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
    if (n.hasAttribute && n.hasAttribute("data-scroll-prevent")) return true;
    const { overflowY } = getComputedStyle(n);
    if ((overflowY === "auto" || overflowY === "scroll") && n.scrollHeight > n.clientHeight) {
      const atTop = n.scrollTop <= 0;
      const atBottom = Math.ceil(n.scrollTop + n.clientHeight) >= n.scrollHeight;
      if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) return true;
    }
  }
  return false;
}

function tick(t) {
  const dt = Math.min((t - lastT) / 1000, 0.05);
  lastT = t;
  const k = 1 - Math.exp(-dt / TAU);
  current += (target - current) * k;
  if (Math.abs(target - current) < 0.4) current = target;
  window.scrollTo({ top: current, left: 0, behavior: "instant" });
  if (current === target) {
    rafId = 0;
    return;
  }
  rafId = requestAnimationFrame(tick);
}

function run() {
  if (rafId) return;
  lastT = performance.now();
  rafId = requestAnimationFrame(tick);
}

function onWheel(e) {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
  if (isLocked()) return;
  const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
  const dy = e.deltaY * unit;
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // horizontal gesture
  if (canScrollInside(e.target, dy)) return;
  e.preventDefault();
  if (!rafId) current = window.scrollY;
  target = clamp(target + dy);
  run();
}

function onScroll() {
  // Native scroll (keyboard, scrollbar drag, anchor jump) — keep our state in sync.
  if (!rafId) {
    current = target = window.scrollY;
  }
}

function onClick(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest("a[href]");
  if (!a || a.target === "_blank") return;
  const url = new URL(a.href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
  const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!el) return;
  e.preventDefault();
  scrollToElement(el);
  if (el.hasAttribute("tabindex")) el.focus({ preventScroll: true });
  history.pushState(null, "", url.hash);
}

export function scrollToY(y, { immediate = false } = {}) {
  target = clamp(y);
  if (immediate) {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    current = target;
    window.scrollTo({ top: target, left: 0, behavior: "instant" });
    return;
  }
  if (!active) {
    window.scrollTo({ top: target, left: 0, behavior: "smooth" });
    return;
  }
  if (!rafId) current = window.scrollY;
  run();
}

export function scrollToElement(el, offset = -92) {
  const y = el.getBoundingClientRect().top + window.scrollY + offset;
  scrollToY(y);
}

export function startSmoothScroll() {
  if (active) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  current = target = window.scrollY;
  active = !reduce && finePointer;
  document.addEventListener("click", onClick);
  window.addEventListener("scroll", onScroll, { passive: true });
  if (active) {
    window.addEventListener("wheel", onWheel, { passive: false });
    document.documentElement.classList.add("has-smooth-scroll");
  }
  listeners = [
    () => document.removeEventListener("click", onClick),
    () => window.removeEventListener("scroll", onScroll),
    () => window.removeEventListener("wheel", onWheel),
  ];
}

export function stopSmoothScroll() {
  listeners.forEach((off) => off());
  listeners = [];
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  active = false;
  document.documentElement.classList.remove("has-smooth-scroll");
}
