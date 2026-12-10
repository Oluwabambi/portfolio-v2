import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const activePath = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [activePath]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about-me", label: "About" },
    { to: "/portfolio", label: "Work" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className={`site-nav${scrolled ? " scrolled" : ""}`}>
      <Link className="nav-brand" to="/">
        Awe<span>.</span>
      </Link>

      <button
        className={`ms-auto nav-toggle${menuOpen ? " open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="nav-toggle-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <nav aria-label="Primary">
        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {links.map((link) => (
            <li key={link.to}>
              <Link
                className={activePath === link.to ? "active" : ""}
                to={link.to}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="nav-cta">
            <Link className="home-btn beige-btn" to="/contact">
              Let’s talk
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Sidebar;
