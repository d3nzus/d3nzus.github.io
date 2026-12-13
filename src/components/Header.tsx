import { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const sections = ["Home", "Projects", "Achievements", "Education"];

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <header
      className="site-header wrap"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      {isHome ? (
        <a className="wordmark" href="#home" aria-label="d3nzus" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" width="32" height="32" alt="" />
          <span>d3nzus</span>
        </a>
      ) : (
        <Link className="wordmark" to="/" aria-label="d3nzus" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" width="32" height="32" alt="" />
          <span>d3nzus</span>
        </Link>
      )}
      <button
        className="menu-toggle"
        ref={toggle}
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={open ? "M5 5l14 14M19 5 5 19" : "M2 8h20M2 16h20"} />
        </svg>
      </button>
      <nav aria-label="Main" id="navigation" className={open ? "is-open" : ""}>
        {sections.map((label) => {
          const hash = `#${label.toLowerCase()}`;
          return isHome ? (
            <a key={label} href={hash} onClick={() => setOpen(false)}>
              {label}
            </a>
          ) : (
            <Link key={label} to={`/${hash}`} onClick={() => setOpen(false)}>
              {label}
            </Link>
          );
        })}
        <Link to="/posts" onClick={() => setOpen(false)} aria-current={pathname.startsWith("/posts") ? "page" : undefined}>
          Blog
        </Link>
      </nav>
    </header>
  );
}

export default Header;
