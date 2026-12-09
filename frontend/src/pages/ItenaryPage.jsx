import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ItineraryView from "../components/ItineraryView";

/** A plan that was just generated. The create endpoint returns the plan itself, passed in via router state. */
const ItenaryPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const plan = location.state?.itenary;

  useEffect(() => {
    if (!plan) navigate("/");
  }, [plan, navigate]);

  if (!plan) return null;

  return <ItineraryView days={plan?.data?.days || []} cover={plan?.data?.coverImage} />;
};

export default ItenaryPage;
