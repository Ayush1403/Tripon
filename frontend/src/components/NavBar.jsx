import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { authState } from "../store/authStore";
import { Flip } from "./ui";
import Logo from "./Logo";

const userLinks = [
  { label: "Plan", to: "/" },
  { label: "My trips", to: "/my-trips" },
  { label: "Events", to: "/user-events" },
  { label: "Bookings", to: "/user-book" },
];
const organiserLinks = [
  { label: "Dashboard", to: "/" },
  { label: "My events", to: "/all-events" },
  { label: "New event", to: "/eventcreate" },
];

/**
 * Pages pass `page`. "home" floats the bar over a photo hero; the rest get a cream bar.
 * The bar steps aside on scroll down and returns on scroll up.
 */
const NavBar = ({ page }) => {
  const { authUser, logout } = authState();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const location = useLocation();
  const overHero = page === "home" && !scrolled;

  const links = authUser?.userType === "Organiser" ? organiserLinks : userLinks;

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 140 && y > lastY.current && !open);
      setScrolled(y > 40);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const navItem = ({ isActive }) =>
    `block rounded-full px-4 py-2 text-[14px] font-bold uppercase tracking-[0.04em] transition-colors ${
      isActive ? "bg-ink text-signal" : "hover:bg-signal"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-out)] ${
        overHero ? "bg-transparent" : "bg-ground/95 backdrop-blur shadow-[0_1px_0_var(--color-line)]"
      } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Link to="/" aria-label="TripOn home" className="shrink-0 transition-transform duration-500 ease-[var(--ease-flip)] hover:-rotate-6 hover:scale-105">
          <Logo className={`w-auto transition-all ${overHero ? "h-[68px] mt-4" : "h-[54px]"}`} />
        </Link>

        {authUser ? (
          <>
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1 rounded-full bg-ground p-1.5 text-ink shadow-[0_8px_30px_-12px_rgba(0,0,0,.35)]">
                {links.map((l) => (
                  <li key={l.to}>
                    <NavLink to={l.to} end className={navItem}>
                      <Flip>{l.label}</Flip>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="hidden lg:flex items-center gap-4">
              <span className={`label !text-[14px] ${overHero ? "!text-ground" : ""}`}>{authUser.fullName}</span>
              <button onClick={logout} className={`btn btn--sm ${overHero ? "btn--ghost-light" : "btn--ghost"}`}>
                <Flip>Log out</Flip>
              </button>
            </div>
            <button
              className="lg:hidden grid place-items-center h-12 w-14 rounded-2xl bg-ground text-ink shadow-[0_8px_30px_-12px_rgba(0,0,0,.35)]"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span aria-hidden="true" className="grid gap-[6px]">
                <i className={`block h-[2.5px] w-6 rounded bg-current transition-transform ${open ? "translate-y-[4px] rotate-45" : ""}`} />
                <i className={`block h-[2.5px] w-6 rounded bg-current transition-transform ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <NavLink to="/login" className={`btn btn--sm ${overHero ? "btn--ghost-light" : "btn--ghost"}`}>
              <Flip>Log in</Flip>
            </NavLink>
            <NavLink to="/signup" className="btn btn--sm btn--signal">
              <Flip>Sign up</Flip>
            </NavLink>
          </div>
        )}
      </div>

      {open && authUser && (
        <div id="mobile-menu" className="on-board fixed inset-0 top-[76px] bg-board text-ground lg:hidden overflow-y-auto">
          <nav aria-label="Main" className="wrap py-8">
            <ul className="grid gap-3">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end className="block">
                    {({ isActive }) => (
                      <span className={`display block rounded-3xl px-6 py-4 text-5xl ${isActive ? "bg-signal text-ink" : "bg-board-2"}`}>{l.label}</span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex items-center justify-between gap-4">
              <span className="label">{authUser.fullName}</span>
              <button onClick={logout} className="btn btn--ghost-light btn--sm">
                Log out
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default NavBar;
