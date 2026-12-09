import React from "react";
import { useNavigate } from "react-router-dom";
import { fmtDate, rupees } from "./ui";

export const tripDays = (item) => item?.plan?.data?.days?.length ?? item?.days ?? null;

/** Trips listed like departures: No. | Destination | Days | Dates | arrow. Whole row is one button. */
export const TripTable = ({ trips, onOpen, dark = false }) => (
  <div role="table" aria-label="Trips" className="w-full">
    <div role="row" className={`hidden md:grid grid-cols-[4rem_1fr_6rem_14rem_3rem] gap-4 pb-3 border-b-2 ${dark ? "border-[#2a2c31]" : "border-ink"}`}>
      {["No.", "Destination", "Days", "Dates", ""].map((h) => (
        <span role="columnheader" key={h} className="label">
          {h}
        </span>
      ))}
    </div>
    {trips.map((item, i) => {
      const days = tripDays(item);
      return (
        <div role="row" key={item._id || i}>
          <button
            type="button"
            onClick={() => onOpen(item)}
            className={`row-link w-full text-left grid grid-cols-[3rem_1fr_auto] md:grid-cols-[4rem_1fr_6rem_14rem_3rem] items-center gap-4 py-5 border-b ${
              dark ? "border-[#2a2c31] hover:text-ink" : "border-line"
            }`}
          >
            <span role="cell" className="mono text-sm">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span role="cell" className="flex items-center gap-4 min-w-0">
              {item?.plan?.data?.coverImage && (
                <img src={item.plan.data.coverImage} alt="" loading="lazy" className="hidden sm:block h-12 w-16 object-cover rounded-[2px] shrink-0" />
              )}
              <span className="display text-3xl md:text-4xl truncate">{item.destination}</span>
            </span>
            <span role="cell" className="mono hidden md:block">
              {days ? `${String(days).padStart(2, "0")} days` : "--"}
            </span>
            <span role="cell" className="mono text-sm hidden md:block">
              {item.startDate ? `${fmtDate(item.startDate)} → ${fmtDate(item.endDate)}` : "--"}
            </span>
            <span role="cell" className="row-arrow mono text-xl justify-self-end" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      );
    })}
  </div>
);

export const bookingState = (event) => ({
  eventId: event._id,
  eventName: event.eventName,
  eventImage: event.eventImage,
  avilableSeats: event.avilableSeats,
  price: event.price,
  eventDate: event.eventDate,
  place: event.place,
});

/** An event as a ticket stub: picture and name on the left, price and action on the stub. */
export const EventStub = ({ event, notch = "var(--color-ground)", action, footer }) => {
  const navigate = useNavigate();
  const soldOut = event.avilableSeats <= 0;
  return (
    <article className="ticket zoom-host grid grid-cols-[1fr] sm:grid-cols-[1fr_11rem] overflow-hidden" style={{ "--notch-bg": notch }}>
      <div className="grid grid-cols-[7rem_1fr] sm:grid-cols-[9rem_1fr] min-h-44">
        <div className="overflow-hidden">
          <img src={event.eventImage} alt={event.eventName} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="p-5 flex flex-col">
          <p className="label truncate">{event.organiserName}</p>
          <h3 className="display text-3xl mt-1 leading-[0.9] line-clamp-2">{event.eventName}</h3>
          <dl className="mt-auto pt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="label !text-[11px]">Where</dt>
              <dd className="truncate">{event.place || "--"}</dd>
            </div>
            <div>
              <dt className="label !text-[11px]">When</dt>
              <dd className="mono">{fmtDate(event.eventDate) || "--"}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="relative border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-line p-5 flex sm:flex-col justify-between gap-3 items-center sm:items-stretch">
        <span aria-hidden="true" className="hidden sm:block absolute -left-[11px] -top-[10px] h-5 w-5 rounded-full" style={{ background: notch }} />
        <span aria-hidden="true" className="hidden sm:block absolute -left-[11px] -bottom-[10px] h-5 w-5 rounded-full" style={{ background: notch }} />
        <div>
          <p className="mono text-2xl font-medium">{rupees(event.price)}</p>
          <p className={`label !text-[11px] ${soldOut ? "!text-stop" : ""}`}>{soldOut ? "Sold out" : `${event.avilableSeats} seats left`}</p>
        </div>
        {action ?? (
          <button
            type="button"
            disabled={soldOut}
            onClick={() => navigate("/book", { state: bookingState(event) })}
            className="btn btn--sm"
            aria-label={soldOut ? `${event.eventName} is sold out` : `Book ${event.eventName}`}
          >
            <span className="flip">
              <span data-label={soldOut ? "Sold out" : "Book"}>{soldOut ? "Sold out" : "Book"}</span>
            </span>
          </button>
        )}
        {footer}
      </div>
    </article>
  );
};
