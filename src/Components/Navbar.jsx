import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaBars, FaXmark } from "react-icons/fa6";
import "./Navbar.css";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about-us", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const { pathname } = useLocation();

  const closeMenu = () => setMenuOpen(false);

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Scroll state: glass shadow after 10px, hide on scroll down / reveal on scroll up
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = Math.max(window.scrollY, 0);
      setScrolled(y > 10);
      const delta = y - lastY.current;
      if (y < 120) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6) lastY.current = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock page scroll, Escape closes, keep nav visible
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const cls = [
    "navbar",
    scrolled ? "is-scrolled" : "",
    hidden && !menuOpen ? "is-hidden" : "",
  ].join(" ").trim();

  return (
    <nav className={cls} aria-label="Primary">
      <div className="navbar-logo">
        <Link to="/" onClick={closeMenu} aria-label="WowIdea Technology — home">
          <span className="logo-icon" aria-hidden="true">W</span>

          <span className="logo-text">
            Wowidea
            <small>TECHNOLOGY</small>
          </span>
        </Link>
      </div>

      <div
        id="main-navigation"
        className={`navbar-links ${menuOpen ? "active" : ""}`}
      >
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} onClick={closeMenu}>
            {l.label}
          </NavLink>
        ))}
      </div>

      <div className="navbar-buttons">
        <Link to="/contact" className="navbar-button" onClick={closeMenu}>
          Let's Talk
          <span aria-hidden="true">
            <FaArrowRightLong />
          </span>
        </Link>
      </div>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <FaXmark /> : <FaBars />}
      </button>
    </nav>
  );
}

export default Navbar;
