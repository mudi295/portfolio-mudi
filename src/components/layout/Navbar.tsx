import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenuAlt3, HiX, HiDownload } from "react-icons/hi";
import { spawnRipple } from "../../lib/ripple";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services & Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`glass fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "shadow-neu" : ""
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="container-max flex h-20 items-center justify-between"
      >
        <Link
          to="/"
          className="text-lg font-extrabold tracking-tight text-primary"
          aria-label="Muhamad Hamudi — home"
        >
          Muhamad<span className="text-gradient"> Hamudi</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors hover:text-primary ${
                    isActive ? "text-primary" : "text-ink-soft"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-xl bg-card shadow-neu"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a href="/resume.pdf" download onMouseDown={spawnRipple} className="btn-primary !py-2.5 text-xs">
            <HiDownload aria-hidden="true" /> <span>Resume</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-card text-primary shadow-neu md:hidden"
        >
          {open ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <ul className="container-max flex flex-col gap-1 py-4">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === "/"}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-sm font-semibold ${
                        isActive ? "bg-card text-primary shadow-neu" : "text-ink-soft"
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-2">
                <a href="/resume.pdf" download onMouseDown={spawnRipple} className="btn-primary w-full">
                  <HiDownload aria-hidden="true" /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
