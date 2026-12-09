import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NavBar from "../components/NavBar.jsx";
import BookingTicket from "../components/BookingTicket.jsx";
import { SeatGauge, occupancy } from "../components/OrganiserTable.jsx";
import { Empty, FigureStrip, Loading, PageHead, SearchInput, Segmented, fmtDate, rupees } from "../components/ui.jsx";
import { eventState } from "../store/eventStore.js";
import { bookingState } from "../store/bookingStore.jsx";
import Foot from "./Foot.jsx";

const EventPages = () => {
  const { eventId } = useParams();
  const { getAllTickets, order, isBookingLoaded, error } = bookingState();
  const { events, getEvent } = eventState();
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (eventId) getAllTickets(eventId);
  }, [eventId, getAllTickets]);

  // Opened straight from a link: load the organiser's events so the header can name this one.
  useEffect(() => {
    if (!Array.isArray(events) || !events.some((e) => e._id === eventId)) getEvent();
  }, [eventId]);

  const event = Array.isArray(events) ? events.find((e) => e._id === eventId) : null;
  const o = event ? occupancy(event) : null;
  const list = Array.isArray(order) ? order : [];
  const q = searchTerm.toLowerCase();
  const shown = list.filter((b) => {
    const match = [b.attendeeDetails?.name, b.attendeeDetails?.Mobile, b.bookingId, b.transactionId].some((v) => String(v ?? "").toLowerCase().includes(q));
    return match && (filter === "all" || b.bookingStatus === filter);
  });
  const paid = list.filter((b) => b.paymentStatus === "paid");

  return (
    <>
      <NavBar page="organise" />
      <main id="main" className="pb-8">
        <PageHead kicker={event ? `Tickets · ${event.place} · ${fmtDate(event.eventDate)}` : "Tickets sold"} title={event?.eventName || "Event tickets"} count={list.length}>
          <SearchInput
            id="ticket-search"
            label="Search by attendee, mobile, booking or transaction ID"
            placeholder="Attendee, mobile or booking ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Segmented
            label="Filter by status"
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: "All" },
              { value: "confirmed", label: "Confirmed" },
              { value: "pending", label: "Pending" },
            ]}
          />
        </PageHead>

        <div className="wrap">
          <div className="mb-12">
            <FigureStrip
              items={[
                { label: "Bookings", value: String(list.length).padStart(2, "0") },
                { label: "Seats sold", value: o ? `${o.booked}/${o.total}` : String(list.reduce((s, b) => s + (b.seatsNeeded || 0), 0)).padStart(2, "0") },
                { label: "Seats left", value: o ? String(o.left).padStart(2, "0") : "--" },
                { label: "Collected", value: rupees(paid.reduce((s, b) => s + (b.totalPrice || 0), 0)) },
              ]}
            />
            {o && (
              <div className="mt-4 flex items-center gap-3">
                <SeatGauge pct={o.pct} />
                <span className="label">{o.pct}% of seats sold</span>
              </div>
            )}
          </div>

          {error && (
            <p role="alert" className="border-2 border-stop text-stop px-4 py-3 mb-8">
              {error}
            </p>
          )}

          {isBookingLoaded ? (
            <Loading>Loading tickets</Loading>
          ) : shown.length > 0 ? (
            <div className="grid gap-6">
              {shown.map((b) => (
                <BookingTicket key={b._id} booking={b} />
              ))}
            </div>
          ) : (
            <Empty
              title={searchTerm || filter !== "all" ? "No match" : "No tickets yet"}
              action={!searchTerm && filter === "all" && <Link to="/all-events" className="link">Back to my events</Link>}
            >
              {searchTerm || filter !== "all"
                ? "Try another search or switch the filter back to All."
                : "When a traveller books this event, their ticket shows up here with the payment details."}
            </Empty>
          )}
        </div>
      </main>
      <Foot />
    </>
  );
};

export default EventPages;
