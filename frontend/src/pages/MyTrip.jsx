import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authState } from "../store/authStore";
import { itenaryState } from "../store/itenaryStore";
import NavBar from "../components/NavBar";
import Foot from "./Foot";
import { TripTable, tripDays } from "../components/Timetable";
import { ButtonLink, Empty, FigureStrip, Loading, PageHead, SearchInput } from "../components/ui";

const MyTrip = () => {
  const { authUser } = authState();
  const { itenaries, itenaryGet, setSelectedItenary } = itenaryState();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!authUser) return;
    itenaryGet().finally(() => setIsLoading(false));
  }, [authUser]);

  const saved = useMemo(() => itenaries.filter((t) => t?.destination), [itenaries]);
  const trips = useMemo(
    () => [...saved].filter((t) => t.destination.toLowerCase().includes(searchTerm.toLowerCase())).reverse(),
    [saved, searchTerm]
  );
  const totalDays = saved.reduce((n, t) => n + (tripDays(t) || 0), 0);

  const open = (item) => {
    setSelectedItenary(item);
    navigate("/itenary");
  };

  return (
    <>
      <NavBar page="explore" />
      <main id="main" className="pb-8">
        <PageHead kicker="Your timetable" title="My trips" count={saved.length}>
          <SearchInput id="trip-search" label="Search trips by destination" placeholder="Search destinations" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          <ButtonLink to="/">Plan a new trip</ButtonLink>
        </PageHead>

        <div className="wrap">
          {saved.length > 0 && (
            <div className="mb-12">
              <FigureStrip
                items={[
                  { label: "Trips", value: String(saved.length).padStart(2, "0") },
                  { label: "Places", value: String(new Set(saved.map((i) => i.destination.toLowerCase())).size).padStart(2, "0") },
                  { label: "Days planned", value: String(totalDays).padStart(2, "0") },
                  { label: "Latest", value: saved[saved.length - 1]?.destination || "--" },
                ]}
              />
            </div>
          )}

          {isLoading ? (
            <Loading>Loading your trips</Loading>
          ) : trips.length > 0 ? (
            <TripTable trips={trips} onOpen={open} />
          ) : (
            <Empty title={searchTerm ? "No match" : "No trips yet"} action={!searchTerm && <ButtonLink to="/">Plan your first trip</ButtonLink>}>
              {searchTerm ? `Nothing saved for "${searchTerm}". Try another spelling.` : "Every plan you print is kept here, with its days and dates."}
            </Empty>
          )}
        </div>
      </main>
      <Foot />
    </>
  );
};

export default MyTrip;
