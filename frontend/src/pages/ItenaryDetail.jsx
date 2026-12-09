import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { itenaryState } from "../store/itenaryStore";
import { eventState } from "../store/eventStore";
import ItineraryView from "../components/ItineraryView";

/** A saved trip, opened from the home timetable or My trips. */
const ItenaryDetail = () => {
  const { selectedItenary } = itenaryState();
  const { getDestinationEvent, eventsDestination } = eventState();

  useEffect(() => {
    if (selectedItenary?.destination) getDestinationEvent(selectedItenary.destination);
  }, [selectedItenary?.destination]);

  if (!selectedItenary) return <Navigate to="/my-trips" replace />;

  const plan = selectedItenary.plan?.data || selectedItenary.data || {};

  return (
    <ItineraryView
      days={plan.days || []}
      destination={selectedItenary.destination}
      startDate={selectedItenary.startDate}
      endDate={selectedItenary.endDate}
      cover={plan.coverImage}
      events={eventsDestination || []}
    />
  );
};

export default ItenaryDetail;
