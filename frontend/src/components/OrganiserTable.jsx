import React from "react";
import { useNavigate } from "react-router-dom";
import { fmtDate, rupees } from "./ui";

/** Seats for an organiser's event. The model stores the total as `Seats` and what is left as `avilableSeats`. */
export const occupancy = (e) => {
  const left = Math.max(0, Number(e?.avilableSeats) || 0);
  const total = Math.max(left, Number(e?.Seats) || 0);
  const booked = total - left;
  return { total, left, booked, pct: total ? Math.round((booked / total) * 100) : 0 };
};

export const isPast = (e) => e?.isExpired || (e?.eventDate && new Date(e.eventDate) < new Date(new Date().toDateString()));

/** Ten little flaps that fill up as seats sell. */
export const SeatGauge = ({ pct, dark = false }) => {
  const lit = Math.round(pct / 10);
  return (
    <span className="flex gap-[3px]" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <i
          key={i}
          className={`block h-4 w-[7px] rounded-[1px] ${
            i < lit ? (pct >= 100 ? "bg-stop" : "bg-signal") : dark ? "bg-board-2" : "bg-line"
          }`}
        />
      ))}
    </span>
  );
};

/** The organiser's events as a departures board: No. | Event | Date | Price | Seats sold | arrow. */
export const EventBoard = ({ events, dark = false }) => {
  const navigate = useNavigate();
  const rule = dark ? "border-[#2a2c31]" : "border-ink";
  return (
    <div role="table" aria-label="Your events" className="w-full">
      <div role="row" className={`hidden lg:grid grid-cols-[3.5rem_1fr_9rem_7rem_13rem_2.5rem] gap-4 pb-3 border-b-2 ${rule}`}>
        {["No.", "Event", "Date", "Price", "Seats sold", ""].map((h) => (
          <span role="columnheader" key={h} className="label">
            {h}
          </span>
        ))}
      </div>
      {events.map((e, i) => {
        const o = occupancy(e);
        const past = isPast(e);
        return (
          <div role="row" key={e._id || i}>
            <button
              type="button"
              onClick={() => navigate(`/eventshow/${e._id}`)}
              aria-label={`${e.eventName}: ${o.booked} of ${o.total} seats sold. View tickets`}
              className={`row-link w-full text-left grid grid-cols-[2.5rem_1fr_auto] lg:grid-cols-[3.5rem_1fr_9rem_7rem_13rem_2.5rem] items-center gap-x-4 gap-y-2 py-5 border-b ${
                dark ? "border-[#2a2c31] hover:text-ink" : "border-line"
              }`}
            >
              <span role="cell" className="mono text-sm self-start lg:self-center pt-2 lg:pt-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span role="cell" className="flex items-center gap-4 min-w-0">
                {e.eventImage && <img src={e.eventImage} alt="" loading="lazy" className="hidden sm:block h-12 w-16 object-cover rounded-[2px] shrink-0" />}
                <span className="min-w-0">
                  <span className="display text-3xl md:text-4xl block truncate">{e.eventName}</span>
                  <span className="label !text-[12px] flex flex-wrap gap-x-3">
                    <span>{e.place}</span>
                    <span className="lg:hidden">{fmtDate(e.eventDate)}</span>
                    <span className="lg:hidden">{rupees(e.price)}</span>
                  </span>
                </span>
              </span>
              <span role="cell" className="mono text-sm hidden lg:flex flex-col">
                {fmtDate(e.eventDate) || "--"}
                {past && <span className="plate plate--ink !text-[10px] mt-1 w-fit">Expired</span>}
              </span>
              <span role="cell" className="mono hidden lg:block">
                {rupees(e.price)}
              </span>
              <span role="cell" className="col-start-2 lg:col-start-auto flex items-center gap-3">
                <SeatGauge pct={o.pct} dark={dark} />
                <span className="mono text-sm whitespace-nowrap">
                  {o.booked}/{o.total}
                </span>
                {o.left === 0 && o.total > 0 && <span className="plate plate--stop !text-[10px]">Full</span>}
              </span>
              <span role="cell" className="row-arrow mono text-xl justify-self-end row-start-1 col-start-3 lg:row-start-auto lg:col-start-auto" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
};
