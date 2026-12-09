import React, { useEffect, useState } from "react";
import { authState } from "../store/authStore";
import { eventState } from "../store/eventStore";
import NavBar from "../components/NavBar";
import Foot from "./Foot";
import { EventStub } from "../components/Timetable";
import { Empty, FigureStrip, Loading, PageHead, SearchInput, Segmented } from "../components/ui";

const UserEvents = () => {
  const { authUser } = authState();
  const { getUserEvent, events: allEvents } = eventState();
  // the backend's nightly job flags past events as expired; travellers only see upcoming ones
  const events = (Array.isArray(allEvents) ? allEvents : []).filter((e) => !e.isExpired);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!authUser) return;
    getUserEvent().finally(() => setIsLoading(false));
  }, [authUser]);

  const q = searchTerm.toLowerCase();
  const shown = [...events]
    .filter((e) => [e.eventName, e.organiserName, e.place].some((v) => v?.toLowerCase().includes(q)))
    .filter((e) => (filter === "available" ? e.avilableSeats > 0 : filter === "soldout" ? e.avilableSeats === 0 : true))
    .reverse();

  const available = events.filter((e) => e.avilableSeats > 0).length;

  return (
    <>
      <NavBar page="explore" />
      <main id="main" className="pb-8">
        <PageHead kicker="Platform notices" title="Events" count={events.length}>
          <SearchInput id="event-search" label="Search events, organisers or places" placeholder="Search events, organisers, places" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          <Segmented
            label="Filter by availability"
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: "All" },
              { value: "available", label: "Seats left" },
              { value: "soldout", label: "Sold out" },
            ]}
          />
        </PageHead>

        <div className="wrap">
          {events.length > 0 && (
            <div className="mb-12">
              <FigureStrip
                items={[
                  { label: "Listed", value: String(events.length).padStart(2, "0") },
                  { label: "Seats left", value: String(available).padStart(2, "0") },
                  { label: "Sold out", value: String(events.length - available).padStart(2, "0") },
                ]}
              />
            </div>
          )}

          {isLoading ? (
            <Loading>Loading events</Loading>
          ) : shown.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {shown.map((ev) => (
                <EventStub key={ev._id} event={ev} />
              ))}
            </div>
          ) : (
            <Empty title={searchTerm || filter !== "all" ? "No match" : "Nothing on yet"}>
              {searchTerm || filter !== "all" ? "Try another search or switch the filter back to All." : "Organisers add new events every week. Check back soon."}
            </Empty>
          )}
        </div>
      </main>
      <Foot />
    </>
  );
};

export default UserEvents;
