import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import NavBar from "../components/NavBar";
import BookingTicket from "../components/BookingTicket";
import { ButtonLink, fmtDate } from "../components/ui";

const BookingSuccessful = () => {
  const booking = useLocation().state?.booking;
  if (!booking) return <Navigate to="/user-book" replace />;

  return (
    <>
      <NavBar page="explore" />
      <main id="main" className="wrap pt-28 md:pt-32 pb-24 max-w-5xl">
        <div className="on-board relative isolate overflow-hidden rounded-[32px] md:rounded-[44px] text-ground px-6 md:px-12 pt-24 md:pt-40 pb-8 md:pb-12">
          <img src="/images/stock/summit-cheer.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,34,30,0)_20%,rgba(34,60,54,.9)_100%)]" />
          <p className="plate">Booking confirmed</p>
          <h1 className="display text-[clamp(3.5rem,9vw,7.5rem)] mt-4">
            You're <span className="hl">booked!</span>
          </h1>
          <p className="text-ground/90 mt-3 text-lg">
            {booking.seatsNeeded} {booking.seatsNeeded === 1 ? "seat" : "seats"}
            {booking.eventDate ? ` for ${fmtDate(booking.eventDate)}` : ""}. Show the booking ID at the entrance.
          </p>
        </div>
        <div className="mt-6">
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
