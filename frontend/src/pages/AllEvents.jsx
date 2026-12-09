import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar.jsx";
import { EventBoard, isPast, occupancy } from "../components/OrganiserTable.jsx";
import { ButtonLink, Empty, FigureStrip, Loading, PageHead, SearchInput, Segmented, rupees } from "../components/ui.jsx";
import { eventState } from "../store/eventStore.js";
import { authState } from "../store/authStore.js";
import Foot from "./Foot.jsx";

// Same bands as before: selling fast is 70% or more of seats sold, slow is under 30%.
const band = (pct) => (pct >= 70 ? "high" : pct >= 30 ? "medium" : "low");

const AllEvents = () => {
  const { getEvent, events, isEventLoading, error } = eventState();
  const { authUser } = authState();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    if (authUser?.userType === "Organiser") getEvent();
  }, [authUser]);

  const list = Array.isArray(events) ? events : [];
  const q = searchTerm.toLowerCase();
  const shown = list.filter((e) => {
    const match = [e.eventName, e.organiserName, e.place].some((v) => v?.toLowerCase().includes(q));
    return match && (filterStatus === "all" || band(occupancy(e).pct) === filterStatus);
  });

  const sold = list.reduce((s, e) => s + occupancy(e).booked, 0);
  const sales = list.reduce((s, e) => s + occupancy(e).booked * (Number(e.price) || 0), 0);
  const full = list.filter((e) => occupancy(e).total > 0 && occupancy(e).left === 0).length;

  return (
    <>
      <NavBar page="organise" />
      <main id="main" className="pb-8">
        <PageHead kicker="Everything you run" title="My events" count={list.length}>
          <SearchInput
            id="event-search"
            label="Search by event, organiser or place"
            placeholder="Event, organiser or place"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Segmented
              label="Filter by seats sold"
              value={filterStatus}
              onChange={setFilterStatus}
              options={[
                { value: "all", label: "All" },
                { value: "high", label: "Selling fast" },
                { value: "medium", label: "Steady" },
                { value: "low", label: "Slow" },
              ]}
            />
            <ButtonLink to="/eventcreate" size="sm">
              New event
            </ButtonLink>
          </div>
        </PageHead>

        <div className="wrap">
          {list.length > 0 && (
            <div className="mb-12">
              <FigureStrip
                items={[
                  { label: "Upcoming", value: String(list.filter((e) => !isPast(e)).length).padStart(2, "0") },
                  { label: "Seats sold", value: String(sold).padStart(2, "0") },
                  { label: "Housefull", value: String(full).padStart(2, "0") },
                  { label: "Ticket sales", value: rupees(sales) },
                ]}
              />
            </div>
          )}

          {error && (
            <p role="alert" className="border-2 border-stop text-stop px-4 py-3 mb-8">
              {error}
            </p>
          )}

          {isEventLoading && !list.length ? (
            <Loading>Loading your events</Loading>
          ) : shown.length > 0 ? (
            <EventBoard events={shown} />
          ) : (
            <Empty
              title={searchTerm || filterStatus !== "all" ? "No match" : "No events yet"}
              action={!searchTerm && filterStatus === "all" && <ButtonLink to="/eventcreate">Post a new event</ButtonLink>}
            >
              {searchTerm || filterStatus !== "all"
                ? "Try another search or switch the filter back to All."
                : "Events you post are listed here with the seats sold so far."}
            </Empty>
          )}
        </div>
      </main>
      <Foot />
    </>
  );
};

export default AllEvents;
