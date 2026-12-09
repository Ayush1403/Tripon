import React from "react";
import { fmtDate, rupees } from "./ui";

/** A booking printed as a ticket: header strip with IDs and status, body with attendee and payment. */
const BookingTicket = ({ booking, notch = "var(--color-ground)" }) => {
  const confirmed = booking.bookingStatus === "confirmed";
  const paid = booking.paymentStatus === "paid";
  // /book/get populates eventId with the event; /book/tickets and /book/verify leave it as an id
  const event = booking.eventId && typeof booking.eventId === "object" ? booking.eventId : null;
  return (
    <article className="ticket border-2 border-ink" style={{ "--notch-bg": notch }}>
      <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="min-w-0">
          <p className="label">Booking</p>
          <h3 className="mono text-xl font-medium truncate">#{booking.bookingId}</h3>
        </div>
        <div className="flex gap-2">
          {booking.bookingStatus && <span className={`plate ${confirmed ? "plate--go" : ""}`}>{booking.bookingStatus}</span>}
          {booking.paymentStatus && <span className={`plate ${paid ? "plate--ink" : "plate--stop"}`}>{booking.paymentStatus}</span>}
        </div>
      </header>
      {event && (
        <div className="grid grid-cols-[5rem_1fr] gap-4 items-center px-5 pb-4">
          {event.eventImage && <img src={event.eventImage} alt="" className="h-14 w-full object-cover rounded-[2px]" />}
          <div className="min-w-0">
            <p className="display text-3xl truncate">{event.eventName}</p>
            <p className="label !text-[12px] truncate">
              {event.place}
              {event.eventDate ? ` · ${fmtDate(event.eventDate)}` : ""}
            </p>
          </div>
        </div>
      )}
      <div className="ticket__perf" />
      <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 px-5 py-5">
        <div>
          <dt className="label">Attendee</dt>
          <dd className="font-semibold mt-1">{booking.attendeeDetails?.name || "--"}</dd>
        </div>
        <div>
          <dt className="label">Mobile</dt>
          <dd className="mono mt-1">{booking.attendeeDetails?.Mobile || "--"}</dd>
        </div>
        <div>
          <dt className="label">Seats</dt>
          <dd className="mono text-2xl mt-0.5">{String(booking.seatsNeeded ?? 0).padStart(2, "0")}</dd>
        </div>
        <div>
          <dt className="label">Paid</dt>
          <dd className="mono text-2xl mt-0.5">{rupees(booking.totalPrice)}</dd>
        </div>
        <div>
          <dt className="label">Event code</dt>
          <dd className="mono mt-1">{booking.eventCode || "--"}</dd>
        </div>
        <div>
          <dt className="label">Method</dt>
          <dd className="mt-1 capitalize">{booking.paymentMethod === "upi" ? "UPI" : booking.paymentMethod || "--"}</dd>
        </div>
        <div className="col-span-2">
          <dt className="label">Transaction</dt>
          <dd className="mono text-sm mt-1 break-all">{booking.transactionId || "--"}</dd>
        </div>
      </dl>
    </article>
  );
};

export default BookingTicket;
