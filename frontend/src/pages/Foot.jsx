import React from "react";
import { Link } from "react-router-dom";
import { authState } from "../store/authStore";
import Logo from "../components/Logo";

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
    <footer className="p-3 mt-8">
      <div className="on-board block topo bg-board text-ground">
        {/* colour stripes along the top edge */}
        <div aria-hidden="true" className="flex h-3">
          <i className="flex-1 bg-signal" />
          <i className="flex-1 bg-leaf" />
          <i className="flex-1 bg-mustard" />
          <i className="flex-1 bg-orange" />
        </div>
        <div className="wrap pt-14 pb-8">
          <div className="grid gap-10 md:grid-cols-12 items-start">
            <div className="md:col-span-5">
              <Logo className="h-24 w-auto -rotate-3" />
              <p className="mt-5 text-lg text-ground/85 max-w-sm">Day-by-day trips across India, and tickets for what is on when you arrive.</p>
            </div>
            <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
              <p className="label mb-4">Explore</p>
              <ul className="grid gap-2">
                {links.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="font-semibold hover:text-signal transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="md:col-span-3">
              <p className="label mb-4">Organisers</p>
              {organiser ? (
                <Link to="/eventcreate" className="btn btn--signal btn--sm">
                  List an event
                </Link>
              ) : (
                <Link to="/signupO" className="btn btn--signal btn--sm">
                  Sell tickets on TripOn
                </Link>
              )}
            </div>
          </div>
          <div className="mt-14 pt-6 border-t border-ground/15 flex flex-wrap justify-between gap-4 label">
            <span>© {new Date().getFullYear()} TripOn</span>
            <span>Maps © OpenStreetMap contributors</span>
            <span>Photos from Pexels</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Foot;
