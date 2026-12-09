import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authState } from "../store/authStore";
import { itenaryState } from "../store/itenaryStore";
import { eventState } from "../store/eventStore";
import NavBar from "../components/NavBar";
import ItenaryCreation from "../components/ItenaryCreation";
import { TripCard, EventStub } from "../components/Timetable";
import { ButtonLink } from "../components/ui";
import Foot from "./Foot";

const STEPS = [
  ["Type a city", "Where you are going, your dates, and roughly what you want to spend."],
  ["Get every day planned", "Gemini lays out the stops for each day, with a photo of every place."],
  ["Follow it on the map", "Each day's stops are numbered on a map with the route between them."],
];

const Home = () => {
  const { authUser } = authState();
  const { itenaries, itenaryGet, setSelectedItenary } = itenaryState();
  const { getUserEvent, events } = eventState();
  const navigate = useNavigate();
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (authUser) {
      itenaryGet();
      getUserEvent();
    }
  }, [authUser]);

  const recentTrips = useMemo(() => (Array.isArray(itenaries) ? [...itenaries] : []).filter((t) => t?.destination).reverse().slice(0, 8), [itenaries]);
  const recentEvents = Array.isArray(events) ? events.filter((e) => !e.isExpired).slice(0, 4) : [];

  const openTrip = (item) => {
    setSelectedItenary(item);
    navigate("/itenary");
  };

  const city = typed.trim();
  const firstName = authUser?.fullName?.split(" ")[0];

  return (
    <>
      <NavBar page="home" />
      <main id="main">
        {/* Hero */}
        <section className="on-board relative isolate text-ground pt-36 md:pt-44 pb-10">
          <img src="/images/stock/hero-tea-hills.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,34,30,.55)_0%,rgba(18,34,30,.25)_40%,rgba(34,60,54,.85)_100%)]" />
          <div className="wrap text-center">
            <p className="plate mb-6">{firstName ? `Hi ${firstName}, where next?` : "Trips across India, planned for you"}</p>
            <h1 className="display text-[clamp(3rem,8.4vw,8rem)] max-w-[15ch] mx-auto [text-shadow:0_4px_30px_rgba(0,0,0,.35)]">
              Get the whole trip to <span className="hl">{city || "anywhere"}</span>, day by day
            </h1>
            <p className="mt-6 max-w-xl mx-auto text-lg text-ground/90">
              Give TripOn a city, two dates and a budget. You get a plan for every day, every stop on a map, and the events on while you are there.
            </p>
          </div>
          <div className="wrap mt-12 md:mt-16 max-w-6xl">
            <ItenaryCreation onDestinationChange={setTyped} />
          </div>
        </section>

        {/* How it works */}
        <section aria-labelledby="how-title" className="bg-board pb-16 md:pb-24">
          <div className="wrap">
            <div className="block topo bg-leaf p-3 md:p-5 grid gap-3 md:gap-5 lg:grid-cols-2">
              <div className="rounded-[28px] md:rounded-[36px] bg-ground p-7 md:p-12 flex flex-col">
                <p className="plate w-fit">How it works</p>
                <h2 id="how-title" className="display text-[clamp(2.6rem,5vw,4.5rem)] mt-5">
                  One city in, <span className="hl">a whole trip</span> out
                </h2>
                <ol className="mt-8 grid gap-5">
                  {STEPS.map(([t, d], i) => (
                    <li key={t} className="grid grid-cols-[3.25rem_1fr] gap-4 items-start">
                      <span className="grid place-items-center h-12 w-12 rounded-full bg-signal display text-2xl">{i + 1}</span>
                      <span>
                        <span className="block font-bold text-lg">{t}</span>
                        <span className="text-muted">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="grid grid-cols-2 gap-3 md:gap-5">
                <div className="photo col-span-2 aspect-[16/10]">
                  <img src="/images/stock/rickshaw-friends.jpg" alt="Friends riding an auto rickshaw on a country road" loading="lazy" />
                </div>
                <div className="photo aspect-square">
                  <img src="/images/stock/train-window.jpg" alt="A traveller looking out of a train window" loading="lazy" />
                </div>
                <div className="photo aspect-square">
                  <img src="/images/stock/green-hiker.jpg" alt="A hiker crossing green hills" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trips */}
        <section aria-labelledby="trips-title" className="wrap py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="label mb-2">Saved plans</p>
              <h2 id="trips-title" className="display text-[clamp(2.75rem,6vw,5rem)]">
                Your <span className="hl">trips</span>
              </h2>
            </div>
            {recentTrips.length > 0 && <ButtonLink to="/my-trips" variant="ghost" size="sm">{`All trips (${itenaries.length})`}</ButtonLink>}
          </div>
          {recentTrips.length > 0 ? (
            <ul className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 md:mx-0 md:px-0 [scrollbar-width:thin]">
              {recentTrips.map((t) => (
                <li key={t._id} className="snap-start shrink-0 w-[72%] sm:w-[42%] lg:w-[23.5%]">
                  <TripCard trip={t} onOpen={openTrip} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="block bg-paper p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-6 items-center">
              <p className="display text-4xl md:text-5xl">No trips yet</p>
              <p className="text-muted max-w-sm">Your first plan shows up here, with its days and dates, as soon as you make it with the form above.</p>
            </div>
          )}
        </section>

        {/* Events */}
        <section aria-labelledby="events-title" className="wrap pb-20 md:pb-28">
          <div className="block topo bg-mustard p-6 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] items-start">
              <div className="lg:sticky lg:top-28">
                <p className="plate plate--ink w-fit">While you're there</p>
                <h2 id="events-title" className="display text-[clamp(2.75rem,6vw,5rem)] mt-5">
                  Events on at <span className="inline-block mt-2 bg-ground rounded-2xl px-3 pt-1">your stops</span>
                </h2>
                <p className="mt-4 max-w-sm">Festivals, food walks and gigs listed by local organisers. Book a seat in a few taps.</p>
                <div className="photo aspect-[4/3] mt-8 hidden lg:block">
                  <img src="/images/stock/holi-crowd.jpg" alt="A crowd celebrating Holi with coloured powder" loading="lazy" />
                </div>
                {recentEvents.length > 0 && (
                  <Link to="/user-events" className="link inline-block mt-6">
                    See all events
                  </Link>
                )}
              </div>
              {recentEvents.length > 0 ? (
                <div className="grid gap-5">
                  {recentEvents.map((ev) => (
                    <EventStub key={ev._id} event={ev} notch="var(--color-mustard)" />
                  ))}
                </div>
              ) : (
                <p className="rounded-3xl bg-ground p-8">No events are listed right now. Organisers add new ones every week.</p>
              )}
            </div>
          </div>
        </section>
      </main>
      <Foot />
    </>
  );
};

export default Home;
