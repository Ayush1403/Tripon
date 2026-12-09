import React, { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import NavBar from "./NavBar";
import Foot from "../pages/Foot";
import { EventStub } from "./Timetable";
import { fmtDate } from "./ui";

// numbered station marker, drawn in the board style
const stationIcon = (n, active) =>
  L.divIcon({
    className: "",
    html: `<div style="display:grid;place-items:center;width:30px;height:30px;border-radius:2px;background:${active ? "#ffc72c" : "#0e0f12"};color:${
      active ? "#0e0f12" : "#ffc72c"
    };font:600 13px 'IBM Plex Mono',monospace;border:2px solid #0e0f12">${String(n).padStart(2, "0")}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -16],
  });

const geocodeCache = new Map();
const getCoordinates = async (placeName) => {
  if (geocodeCache.has(placeName)) return geocodeCache.get(placeName);
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(placeName)}`);
    const data = await res.json();
    const out = data.length > 0 ? { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) } : null;
    geocodeCache.set(placeName, out);
    return out;
  } catch {
    return null;
  }
};

const AutoZoom = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords.length === 0) return;
    map.fitBounds(
      coords.map((c) => [c.lat, c.lng]),
      { padding: [40, 40], maxZoom: 14 }
    );
  }, [coords, map]);
  return null;
};

const Routing = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (!map || coords.length < 2) return;
    const control = L.Routing.control({
      waypoints: coords.map((c) => L.latLng(c.lat, c.lng)),
      routeWhileDragging: false,
      show: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: false,
      createMarker: () => null,
      lineOptions: { styles: [{ color: "#0e0f12", weight: 5, opacity: 0.9 }, { color: "#ffc72c", weight: 2, opacity: 1 }] },
    }).addTo(map);
    return () => map.removeControl(control);
  }, [coords, map]);
  return null;
};

/**
 * The itinerary as a timetable: route line of days and stops on the right, the selected day's map
 * pinned on the left. Used for both a fresh plan and a saved one.
 */
const ItineraryView = ({ days = [], destination, startDate, endDate, cover, events = [] }) => {
  const [dayIndex, setDayIndex] = useState(0);
  const [activeStop, setActiveStop] = useState(null);
  const [coords, setCoords] = useState([]);
  const day = days[dayIndex] || days[0];
  const title = destination || days[0]?.city || "Your itinerary";

  useEffect(() => {
    let cancelled = false;
    setCoords([]);
    if (!day?.places?.length) return;
    (async () => {
      const result = await Promise.all(
        day.places.map(async (place, i) => {
          const c = await getCoordinates(`${place.name}, ${day.city || destination || ""}`);
          const c2 = c || (await getCoordinates(place.name));
          return c2 ? { ...c2, name: place.name, i } : null;
        })
      );
      if (!cancelled) setCoords(result.filter(Boolean));
    })();
    return () => {
      cancelled = true;
    };
  }, [dayIndex, days]);

  const totalStops = useMemo(() => days.reduce((n, d) => n + (d.places?.length || 0), 0), [days]);

  return (
    <>
      <NavBar page="itinerary" />
      <main id="main">
        <header className="wrap pt-28 md:pt-36 pb-10">
          <div className="grid gap-6 lg:grid-cols-12 items-end border-b-2 border-ink pb-8">
            <div className="lg:col-span-8">
              <p className="label mb-3">Timetable{startDate ? ` · ${fmtDate(startDate)} → ${fmtDate(endDate)}` : ""}</p>
              <h1 className="display text-[clamp(3.5rem,11vw,10rem)] break-words">{title}</h1>
            </div>
            <dl className="lg:col-span-4 grid grid-cols-2 gap-6">
              <div>
                <dt className="label">Days</dt>
                <dd className="mono text-4xl">{String(days.length).padStart(2, "0")}</dd>
              </div>
              <div>
                <dt className="label">Stops</dt>
                <dd className="mono text-4xl">{String(totalStops).padStart(2, "0")}</dd>
              </div>
            </dl>
          </div>
          {cover && <img src={cover} alt={`${title}`} className="mt-8 h-[38vh] min-h-56 w-full object-cover rounded-[2px]" />}
        </header>

        {days.length === 0 ? (
          <p className="wrap text-muted">This plan has no days yet.</p>
        ) : (
          <section aria-label="Day by day" className="wrap grid gap-10 lg:grid-cols-12">
            {/* Map: sticky on desktop */}
            <div className="lg:col-span-6 lg:sticky lg:top-24 self-start">
              <div className="flex items-center justify-between mb-3">
                <p className="label">
                  Day {String(dayIndex + 1).padStart(2, "0")} · {day?.city || title}
                </p>
                <p className="label">{coords.length ? `${coords.length} on map` : "Locating stops…"}</p>
              </div>
              <div className="border-2 border-ink rounded-[2px] overflow-hidden h-[52vh] min-h-80">
                <MapContainer center={[22, 77]} zoom={5} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
                  <TileLayer
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  {coords.map((c) => (
                    <Marker key={`${dayIndex}-${c.i}`} position={[c.lat, c.lng]} icon={stationIcon(c.i + 1, activeStop === c.i)} riseOnHover>
                      <Popup>{c.name}</Popup>
                    </Marker>
                  ))}
                  <AutoZoom coords={coords} />
                  <Routing coords={coords} />
                </MapContainer>
              </div>
            </div>

            {/* Route line */}
            <ol className="lg:col-span-6 relative">
              {days.map((d, di) => {
                const isOpen = di === dayIndex;
                return (
                  <li key={d._id || di} className="relative pl-12 pb-2">
                    <span aria-hidden="true" className="absolute left-[15px] top-0 bottom-0 w-[2px] bg-ink" />
                    <span
                      aria-hidden="true"
                      className={`absolute left-[6px] top-6 h-5 w-5 rounded-[2px] border-2 border-ink ${isOpen ? "bg-signal" : "bg-ground"}`}
                    />
                    <h2>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`day-${di}`}
                        onClick={() => {
                          setDayIndex(di);
                          setActiveStop(null);
                        }}
                        className="row-link w-full text-left flex items-baseline justify-between gap-4 py-4 px-3 -mx-3"
                        aria-current={isOpen ? "true" : undefined}
                      >
                        <span className="flex items-baseline gap-4 min-w-0">
                          <span className="mono text-sm shrink-0">DAY {String(di + 1).padStart(2, "0")}</span>
                          <span className="display text-4xl md:text-5xl truncate">{d.city || title}</span>
                        </span>
                        <span className="mono text-sm shrink-0">{d.places?.length || 0} {d.places?.length === 1 ? "stop" : "stops"}</span>
                      </button>
                    </h2>
                    {isOpen && (
                      <ul id={`day-${di}`} className="pb-8 pt-2 grid gap-1">
                        {(d.places || []).map((p, pi) => (
                          <li key={p._id || pi}>
                            <button
                              type="button"
                              onMouseEnter={() => setActiveStop(pi)}
                              onFocus={() => setActiveStop(pi)}
                              onClick={() => setActiveStop(pi)}
                              className={`w-full text-left grid grid-cols-[2.5rem_1fr_5.5rem] gap-4 py-4 border-t border-line items-start ${
                                activeStop === pi ? "bg-paper" : ""
                              }`}
                            >
                              <span className="mono text-sm pt-1">{String(pi + 1).padStart(2, "0")}</span>
                              <span>
                                <span className="block font-semibold text-lg leading-snug">{p.name}</span>
                                {p.description && <span className="block text-muted mt-1 text-[15px]">{p.description}</span>}
                              </span>
                              {p.image ? (
                                <img src={p.image} alt="" loading="lazy" className="h-16 w-full object-cover rounded-[2px]" onError={(e) => (e.currentTarget.style.display = "none")} />
                              ) : (
                                <span />
                              )}
                            </button>
                          </li>
                        ))}
                        {!d.places?.length && <li className="text-muted py-4">No stops planned for this day.</li>}
                      </ul>
                    )}
                  </li>
                );
              })}
              <li className="relative pl-12 pt-2">
                <span aria-hidden="true" className="absolute left-[6px] top-2 h-5 w-5 bg-ink rounded-[2px]" />
                <span className="label">Terminus</span>
              </li>
            </ol>
          </section>
        )}

        {events.filter((e) => !e.isExpired).length > 0 && (
          <section aria-labelledby="dest-events" className="wrap mt-24">
            <div className="border-t-2 border-ink pt-8 mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 id="dest-events" className="display text-[clamp(2.5rem,5vw,4.5rem)]">
                On in {title}
              </h2>
              <p className="label">{events.length} listed</p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {events.filter((e) => !e.isExpired).map((ev) => (
                <EventStub key={ev._id} event={ev} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Foot />
    </>
  );
};

export default ItineraryView;
