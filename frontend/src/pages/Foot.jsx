import React from "react";
import { Link } from "react-router-dom";
import { authState } from "../store/authStore";

const Foot = () => {
  const { authUser } = authState();
  const organiser = authUser?.userType === "Organiser";
  const links = organiser
    ? [
        ["Dashboard", "/"],
        ["My events", "/all-events"],
        ["New event", "/eventcreate"],
      ]
    : [
        ["Plan a trip", "/"],
        ["My trips", "/my-trips"],
        ["Events", "/user-events"],
        ["Bookings", "/user-book"],
      ];

  return (
    <footer className="on-board bg-board text-paper mt-24 overflow-hidden">
      <div className="wrap pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-12">
          <p className="md:col-span-5 text-lg text-[#cfcdc5] max-w-sm">
            Trip plans that read like a timetable, and tickets for what is on when you arrive.
          </p>
          <nav aria-label="Footer" className="md:col-span-4 md:col-start-7">
            <p className="label mb-4">Platforms</p>
            <ul className="grid gap-2">
              {links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-signal transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="label mb-4">Organisers</p>
            {organiser ? (
              <Link to="/eventcreate" className="hover:text-signal transition-colors">
                List an event
              </Link>
            ) : (
              <Link to="/signupO" className="hover:text-signal transition-colors">
                Sell tickets on TripOn
              </Link>
            )}
          </div>
        </div>
        <p
          aria-hidden="true"
          className="display text-signal mt-16 select-none leading-[0.78] text-[clamp(6rem,27vw,24rem)] -ml-[0.04em]"
        >
          TripOn
        </p>
        <div className="mt-6 flex flex-wrap justify-between gap-4 label">
          <span>© {new Date().getFullYear()} TripOn</span>
          <span>Maps © OpenStreetMap contributors</span>
          <span>Hero footage: mani kumar on Pexels</span>
        </div>
      </div>
    </footer>
  );
};

export default Foot;
