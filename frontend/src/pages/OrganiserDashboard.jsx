import React, { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar.jsx";
import SplitFlap from "../components/SplitFlap.jsx";
import { EventBoard, isPast, occupancy } from "../components/OrganiserTable.jsx";
import { ButtonLink, FigureStrip, Loading, fmtDate, rupees } from "../components/ui.jsx";
import { eventState } from "../store/eventStore.js";
import { authState } from "../store/authStore.js";
import Foot from "./Foot.jsx";

const IDLE = ["ON SALE", "BOARDING", "HOUSEFULL", "TONIGHT"];

const OrganiserDashboard = () => {
  const { getEvent, events, isEventLoading, error } = eventState();
  const { authUser } = authState();

  useEffect(() => {
    if (authUser?.userType === "Organiser") getEvent();
  }, [authUser]);

  const list = Array.isArray(events) ? events : [];
  const upcoming = useMemo(
    () => list.filter((e) => !isPast(e)).sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate)),
    [list]
  );
  const next = upcoming[0];
  const totals = list.reduce(
    (t, e) => {
      const o = occupancy(e);
      t.sold += o.booked;
      t.seats += o.total;
      t.sales += o.booked * (Number(e.price) || 0);
      return t;
    },
    { sold: 0, seats: 0, sales: 0 }
  );

  const stamp = new Date().toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short" });
  const firstName = authUser?.fullName?.split(" ")[0];
  const nextOcc = next && occupancy(next);

  return (
    <>
      <NavBar page="home" />
      <main id="main">
        <section className="on-board bg-board text-paper pt-28 md:pt-32 pb-16 md:pb-24">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-6">
                <span className="plate">Control room</span>
                <span className="label">{stamp}</span>
                <span className="label">{upcoming.length} on the board</span>
              </div>

              <SplitFlap
                word={next?.place?.toUpperCase()}
                idleWords={IDLE}
                cells={9}
                label="Next event city"
                className="[--flap-w:clamp(28px,8.4vw,74px)] [--flap-gap:clamp(3px,0.7vw,7px)]"
              />

              <div className="mt-4 grid grid-cols-3 max-w-[40rem] border-t border-[#2a2c31] pt-3">
                <span className="label">Next up</span>
                <span className="label col-span-2 text-signal! truncate">
                  {next ? `${next.eventName} · ${fmtDate(next.eventDate)}` : "Nothing scheduled"}
                </span>
              </div>

              <h1 className="display mt-12 md:mt-16 text-[clamp(3rem,7.2vw,6.6rem)] max-w-[12ch]">
                {firstName ? `${firstName}, fill` : "Fill"} every seat on the board.
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg text-[#cfcdc5]">
                Publish an event and travellers planning a trip to that city see it on their itinerary. Seats count down here as
                tickets sell.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/eventcreate" variant="signal">
                  Post a new event
                </ButtonLink>
                <ButtonLink to="/all-events" variant="ghost-light">
                  All my events
                </ButtonLink>
              </div>
            </div>

            {next && (
              <aside aria-label="Next event" className="lg:col-span-5 lg:col-start-8">
                <div className="ticket" style={{ "--notch-bg": "var(--color-board)" }}>
                  <div className="flex items-center justify-between px-6 pt-5 pb-4">
                    <p className="label !text-ink">Next departure</p>
                    <p className="label">{fmtDate(next.eventDate)}</p>
                  </div>
                  <div className="ticket__perf">
                    {next.eventImage && <img src={next.eventImage} alt="" className="h-44 w-full object-cover" />}
                    <div className="px-6 py-5">
                      <p className="label">{next.organiserName}</p>
                      <p className="display text-4xl mt-1 leading-[0.9]">{next.eventName}</p>
                      <dl className="mt-5 grid grid-cols-3 gap-4">
                        <div>
                          <dt className="label">Where</dt>
                          <dd className="mt-1 truncate">{next.place}</dd>
                        </div>
                        <div>
                          <dt className="label">Sold</dt>
                          <dd className="mono text-xl mt-1">
                            {nextOcc.booked}/{nextOcc.total}
                          </dd>
                        </div>
                        <div>
                          <dt className="label">Price</dt>
                          <dd className="mono text-xl mt-1">{rupees(next.price)}</dd>
                        </div>
                      </dl>
                      <Link to={`/eventshow/${next._id}`} className="link inline-block mt-5">
                        See tickets sold
                      </Link>
                    </div>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </section>

        <section aria-labelledby="board-title" className="wrap py-20 md:py-28">
          <div className="mb-12">
            <FigureStrip
              items={[
                { label: "Events", value: String(list.length).padStart(2, "0") },
                { label: "Upcoming", value: String(upcoming.length).padStart(2, "0") },
                { label: "Seats sold", value: `${totals.sold}/${totals.seats}` },
                { label: "Ticket sales", value: rupees(totals.sales) },
              ]}
            />
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <h2 id="board-title" className="display text-[clamp(2.75rem,6vw,5rem)]">
              Latest events
            </h2>
            {list.length > 5 && (
              <Link to="/all-events" className="link">
                All events ({list.length})
              </Link>
            )}
          </div>

          {error && (
            <p role="alert" className="border-2 border-stop text-stop px-4 py-3 mb-8">
              {error}
            </p>
          )}

          {isEventLoading && !list.length ? (
            <Loading>Loading your events</Loading>
          ) : list.length ? (
            <EventBoard events={list.slice(0, 5)} />
          ) : (
            <div className="border-y-2 border-ink py-12 grid md:grid-cols-2 gap-6 items-center">
              <p className="display text-4xl md:text-5xl text-muted">The board is empty</p>
              <div>
                <p className="text-muted max-w-sm mb-6">Post your first event. It shows up for every traveller planning a trip to that city.</p>
                <ButtonLink to="/eventcreate">Post a new event</ButtonLink>
              </div>
            </div>
          )}
        </section>
      </main>
      <Foot />
    </>
  );
};

export default OrganiserDashboard;
