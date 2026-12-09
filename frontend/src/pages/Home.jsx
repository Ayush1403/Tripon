import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authState } from "../store/authStore";
import { itenaryState } from "../store/itenaryStore";
import { eventState } from "../store/eventStore";
import NavBar from "../components/NavBar";
import ItenaryCreation from "../components/ItenaryCreation";
import SplitFlap from "../components/SplitFlap";
import { TripTable, EventStub } from "../components/Timetable";
import Foot from "./Foot";

const IDLE = ["JAIPUR", "GOA", "LEH", "MUNNAR", "VARANASI", "HAMPI", "SHILLONG", "UDAIPUR", "RISHIKESH"];

const Home = () => {
  const { authUser } = authState();
  const { itenaries, itenaryGet, setSelectedItenary, isItenaryCreating } = itenaryState();
  const { getUserEvent, events } = eventState();
  const navigate = useNavigate();
  const [typed, setTyped] = useState("");
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (authUser) {
      itenaryGet();
      getUserEvent();
    }
  }, [authUser]);

  const recentTrips = useMemo(() => (Array.isArray(itenaries) ? [...itenaries] : []).filter((t) => t?.destination).reverse().slice(0, 6), [itenaries]);
  const recentEvents = Array.isArray(events) ? events.filter((e) => !e.isExpired).slice(0, 4) : [];

  const openTrip = (item) => {
    setSelectedItenary(item);
    navigate("/itenary");
  };

  const boardWord = isItenaryCreating ? "PLANNING" : typed.trim() ? typed.trim() : undefined;
  const now = new Date();
  const stamp = now.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short" });
  const firstName = authUser?.fullName?.split(" ")[0];

  return (
    <>
      <NavBar page="home" />
      <main id="main">
        {/* Board */}
        <section className="on-board relative isolate overflow-hidden bg-board text-paper pt-28 md:pt-32 pb-16 md:pb-24">
          {!reducedMotion && (
            <video
              aria-hidden="true"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
              src="/videos/hero-train.mp4"
              poster="/videos/hero-train.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          )}
          {/* wash in the board colour so the flaps and type stay readable over the footage */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,15,18,.92)_0%,rgba(14,15,18,.72)_55%,rgba(14,15,18,.55)_100%),linear-gradient(180deg,rgba(14,15,18,.5)_0%,rgba(14,15,18,0)_30%,rgba(14,15,18,.85)_100%)]"
          />
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-6">
                <span className="plate">Departures</span>
                <span className="label">{stamp}</span>
                <span className="label">Platform 01</span>
              </div>

              <SplitFlap
                word={boardWord}
                idleWords={IDLE}
                cells={9}
                label="Destination"
                className="[--flap-w:clamp(28px,8.4vw,74px)] [--flap-gap:clamp(3px,0.7vw,7px)]"
              />

              <div className="mt-4 grid grid-cols-3 max-w-[40rem] border-t border-[#2a2c31] pt-3">
                <span className="label">Status</span>
                <span className="label col-span-2 text-signal!">{isItenaryCreating ? "Planning your days" : typed ? "Ready when you are" : "Boarding"}</span>
              </div>

              <h1 className="display mt-12 md:mt-16 text-[clamp(3rem,7.2vw,6.6rem)] max-w-[11ch]">
                Type a city. Get the whole trip, day by day.
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg text-[#cfcdc5]">
                {firstName ? `${firstName}, give` : "Give"} TripOn a destination, two dates and a budget. You get a plan for every day, every stop on a
                map, and the events on while you are there.
              </p>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 lg:mt-2">
              <ItenaryCreation onDestinationChange={setTyped} />
            </div>
          </div>
        </section>

        {/* Trips */}
        <section aria-labelledby="trips-title" className="wrap py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <h2 id="trips-title" className="display text-[clamp(2.75rem,6vw,5rem)]">
              Your trips
            </h2>
            {recentTrips.length > 0 && (
              <Link to="/my-trips" className="link">
                All trips ({itenaries.length})
              </Link>
            )}
          </div>
          {recentTrips.length > 0 ? (
            <TripTable trips={recentTrips} onOpen={openTrip} />
          ) : (
            <div className="border-y-2 border-ink py-12 grid md:grid-cols-2 gap-6 items-center">
              <p className="display text-4xl md:text-5xl text-muted">No departures yet</p>
              <p className="text-muted max-w-sm">
                Your first plan will be listed here, with its days and dates, the moment you print it from the ticket above.
              </p>
            </div>
          )}
        </section>

        {/* Events */}
        <section aria-labelledby="events-title" className="bg-ink text-paper on-board py-20 md:py-28">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="label mb-3">Platform notices</p>
                <h2 id="events-title" className="display text-[clamp(2.75rem,6vw,5rem)]">
                  On at your stops
                </h2>
              </div>
              {recentEvents.length > 0 && (
                <Link to="/user-events" className="link">
                  All events
                </Link>
              )}
            </div>
            {recentEvents.length > 0 ? (
              <div className="grid gap-6 lg:grid-cols-2">
                {recentEvents.map((ev, i) => (
                  <div key={ev._id} className={i % 2 ? "lg:mt-12" : ""}>
                    <EventStub event={ev} notch="var(--color-ink)" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[#cfcdc5] border-y border-[#2a2c31] py-10">
                No events are listed right now. Organisers add new ones every week.
              </p>
            )}
          </div>
        </section>
      </main>
      <Foot />
    </>
  );
};

export default Home;
