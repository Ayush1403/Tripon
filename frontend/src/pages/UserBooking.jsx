import React, { useEffect, useState } from "react";
import { authState } from "../store/authStore";
import { bookingState } from "../store/bookingStore";
import NavBar from "../components/NavBar";
import Foot from "./Foot";
import BookingTicket from "../components/BookingTicket";
import { ButtonLink, Empty, FigureStrip, Loading, PageHead, SearchInput, Segmented, rupees } from "../components/ui";

const UserBooking = () => {
  const { authUser } = authState();
  const { getTickets, order, isBookingLoaded, error } = bookingState();
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (authUser?._id) getTickets(authUser._id);
  }, [authUser]);

  const list = Array.isArray(order) ? order : [];
  const q = searchTerm.toLowerCase();
  const shown = list.filter((b) => {
    const match = [b.attendeeDetails?.name, b.eventCode, b.bookingId].some((v) => v?.toLowerCase().includes(q));
    return match && (filter === "all" || b.bookingStatus === filter);
  });

  return (
    <>
      <NavBar page="explore" />
      <main id="main" className="pb-8">
        <PageHead kicker="Tickets" title="Bookings" count={list.length}>
          <SearchInput id="booking-search" label="Search by name, event code or booking ID" placeholder="Name, event code or booking ID" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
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
          {list.length > 0 && (
            <div className="mb-12">
              <FigureStrip
                items={[
                  { label: "Bookings", value: String(list.length).padStart(2, "0") },
                  { label: "Confirmed", value: String(list.filter((b) => b.bookingStatus === "confirmed").length).padStart(2, "0") },
                  { label: "Spent", value: rupees(list.reduce((s, b) => s + (b.totalPrice || 0), 0)) },
                ]}
              />
            </div>
          )}

          {error && (
            <p role="alert" className="border-2 border-stop text-stop px-4 py-3 mb-8">
              {error}
            </p>
          )}

          {isBookingLoaded ? (
            <Loading>Loading your bookings</Loading>
          ) : shown.length > 0 ? (
            <div className="grid gap-6">
              {shown.map((b) => (
                <BookingTicket key={b._id} booking={b} />
              ))}
            </div>
          ) : (
            <Empty
              title={searchTerm || filter !== "all" ? "No match" : "No tickets yet"}
              action={!searchTerm && filter === "all" && <ButtonLink to="/user-events">Browse events</ButtonLink>}
            >
              {searchTerm || filter !== "all" ? "Try another search or switch the filter back to All." : "Book an event and your ticket appears here."}
            </Empty>
          )}
        </div>
      </main>
      <Foot />
    </>
  );
};

export default UserBooking;
