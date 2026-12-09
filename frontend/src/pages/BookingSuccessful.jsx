import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import NavBar from "../components/NavBar";
import SplitFlap from "../components/SplitFlap";
import BookingTicket from "../components/BookingTicket";
import { ButtonLink, fmtDate } from "../components/ui";

const BookingSuccessful = () => {
  const booking = useLocation().state?.booking;
  if (!booking) return <Navigate to="/user-book" replace />;

  return (
    <>
      <NavBar page="explore" />
      <main id="main" className="wrap pt-28 md:pt-36 pb-24 max-w-4xl">
        <div className="on-board bg-board text-paper p-6 md:p-10 rounded-[2px]">
          <p className="label mb-5">Status</p>
          <SplitFlap word="CONFIRMED" cells={9} label="Booking status" className="[--flap-w:clamp(24px,7vw,64px)] [--flap-gap:4px]" />
          <h1 className="display text-5xl md:text-7xl mt-10">You're booked</h1>
          <p className="text-[#cfcdc5] mt-3">
            {booking.seatsNeeded} {booking.seatsNeeded === 1 ? "seat" : "seats"}
            {booking.eventDate ? ` for ${fmtDate(booking.eventDate)}` : ""}. Show the booking ID at the entrance.
          </p>
        </div>
        <div className="mt-8">
          <BookingTicket booking={booking} />
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink to="/user-book">See all bookings</ButtonLink>
          <ButtonLink to="/" variant="ghost">
            Plan a trip
          </ButtonLink>
        </div>
      </main>
    </>
  );
};

export default BookingSuccessful;
