import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Mark, Arrow } from "./Icons";
const links = ["Home", "Studio", "Work", "Blog", "Contact"];
function Identity() {
  return (
    <Link className="identity" to="/home" aria-label="ÀṢẸ home">
      <Mark />
      ÀṢẸ
    </Link>
  );
}
function SiteLinks() {
  return links.map((label) => (
    <Link key={label} to={`/${label.toLowerCase()}`}>
      {label}
    </Link>
  ));
}
export function Navigation() {
  const { pathname } = useLocation();
  const [hover, setHover] = useState(null);
  const tabs = links.slice(0, 4);
  const current = tabs.findIndex(
    (label) => label.toLowerCase() === pathname.split("/")[1],
  );
  const active = hover ?? current;
  return (
    <nav
      aria-label="Main"
      onMouseLeave={() => setHover(null)}
      onBlur={() => setHover(null)}
    >
      <i
        className="slider"
        style={{
          transform: `translateX(${Math.max(0, active) * 100}%)`,
          opacity: active < 0 ? 0 : 1,
        }}
      />
      {tabs.map((label, i) => (
        <NavLink
          key={label}
          to={`/${label.toLowerCase()}`}
          onMouseEnter={() => setHover(i)}
          onFocus={() => setHover(i)}
          onClick={() => setHover(null)}
          className={active === i ? "active" : ""}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
export function Menu({ menuRef }) {
  return (
    <dialog
      ref={menuRef}
      className="navmenu"
      aria-labelledby="dialogTitle"
      onClick={(e) => {
        if (e.target === menuRef.current || e.target.closest("a"))
          menuRef.current.close();
      }}
    >
      <button
        id="close"
        aria-label="Close"
        onClick={() => menuRef.current.close()}
      >
        ×
      </button>
      <h2 id="dialogTitle">ÀṢẸ</h2>
      <div>
        <SiteLinks />
      </div>
    </dialog>
  );
}
export function Header() {
  return (
    <header className="top">
      <Identity />
      <Navigation />
      <NavLink className="btn" to="/contact">
        Contact Us <Arrow />
      </NavLink>
    </header>
  );
}
export function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="foot">
      <div className="wrap">
        {!["/contact", "/book"].includes(pathname) && (
          <div className="footcta">
            <div className="eyebrow">Have a project in mind?</div>
            <Link to="/contact" className="biglink">
              <span>
                Let’s <em>talk.</em>
              </span>
              <span className="nudge">
                <Arrow />
              </span>
            </Link>
          </div>
        )}
        <div className="tail">
          <Identity />
          <div className="footlinks">
            <SiteLinks />
          </div>
          <small>© 2026 ÀṢẸ Studio &nbsp; · &nbsp; Lagos, NG</small>
        </div>
      </div>
    </footer>
  );
}
