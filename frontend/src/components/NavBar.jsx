import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { authState } from "../store/authStore";
import { Flip } from "./ui";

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
 * Pages pass `page`. "home" sits on the dark board, the rest sit on the light sheet.
 * The bar steps aside on scroll down and returns on scroll up.
 */
const NavBar = ({ page }) => {
  const { authUser, logout } = authState();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const location = useLocation();
  const dark = page === "home";

  const links = authUser?.userType === "Organiser" ? organiserLinks : userLinks;

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 120 && y > lastY.current && !open);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const tone = dark ? "on-board bg-board text-paper border-[#2a2c31]" : "bg-ground text-ink border-ink";

  const navItem = ({ isActive }) =>
    `relative py-2 text-[15px] font-medium ${isActive ? "after:absolute after:left-0 after:right-0 after:-bottom-[2px] after:h-[3px] after:bg-signal" : ""}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-2 transition-transform duration-500 ease-[var(--ease-flip)] ${tone} ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2" aria-label="TripOn home">
          <span className="grid h-8 w-7 place-items-center rounded-[2px] bg-board-2 text-signal display text-xl relative after:absolute after:inset-x-0 after:top-1/2 after:h-[2px] after:bg-board">
            T
          </span>
          <span className="display text-2xl tracking-tight">TripOn</span>
        </Link>

        {authUser ? (
          <>
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {links.map((l) => (
                  <li key={l.to}>
                    <NavLink to={l.to} end className={navItem}>
                      <Flip>{l.label}</Flip>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="hidden lg:flex items-center gap-5">
              <span className="label !text-[12px]">{authUser.fullName}</span>
              <button onClick={logout} className={`btn btn--sm ${dark ? "btn--ghost-light" : "btn--ghost"}`}>
                <Flip>Log out</Flip>
              </button>
            </div>
            <button
              className="lg:hidden min-h-11 px-3 font-mono text-sm uppercase tracking-wider border-2 border-current rounded-[2px]"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <NavLink to="/login" className={`btn btn--sm ${dark ? "btn--ghost-light" : "btn--ghost"}`}>
              <Flip>Log in</Flip>
            </NavLink>
            <NavLink to="/signup" className={`btn btn--sm ${dark ? "btn--signal" : ""}`}>
              <Flip>Sign up</Flip>
            </NavLink>
          </div>
        )}
      </div>

      {open && authUser && (
        <div id="mobile-menu" className="on-board fixed inset-0 top-16 bg-board text-paper lg:hidden overflow-y-auto">
          <nav aria-label="Main" className="wrap py-8">
            <ul className="border-t border-[#2a2c31]">
              {links.map((l, i) => (
                <li key={l.to} className="border-b border-[#2a2c31]">
                  <NavLink to={l.to} end className="flex items-baseline justify-between py-5">
                    {({ isActive }) => (
                      <>
                        <span className={`display text-5xl ${isActive ? "text-signal" : ""}`}>{l.label}</span>
                        <span className="label">{String(i + 1).padStart(2, "0")}</span>
                      </>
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
