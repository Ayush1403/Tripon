import React, { useEffect } from "react";
import { authState } from "./store/authStore";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import BookingPage from "./pages/BookingPage";
import ItenaryDetail from "./pages/ItenaryDetail";
import ItenaryPage from "./pages/ItenaryPage";
import SignUpOrganiser from "./pages/SignUpOrganiser";
import OrganiserDashboard from "./pages/OrganiserDashboard";
import BookingSuccessful from "./pages/BookingSuccessful";
import EventCreation from "./pages/EventCreation";
import EventPages from "./pages/EventPages";
import AllEvents from "./pages/AllEvents";
import UserBooking from "./pages/UserBooking";
import MyTrip from "./pages/MyTrip";
import UserEvents from "./pages/UserEvents";

const titles = {
  "/": "Plan a trip",
  "/login": "Log in",
  "/signup": "Sign up",
  "/signupO": "Organiser sign up",
  "/itenary": "Itinerary",
  "/itenaryP": "Your new itinerary",
  "/my-trips": "My trips",
  "/user-events": "Events",
  "/user-book": "My bookings",
  "/book": "Book tickets",
  "/booksuccess": "Booking confirmed",
  "/all-events": "My events",
  "/eventcreate": "New event",
};

const NotFound = () => (
  <main id="main" className="on-board relative isolate min-h-dvh text-ground grid place-items-center px-5">
    <img src="/images/stock/foggy-path.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[rgba(34,60,54,.72)]" />
    <div className="text-center">
      <p className="display hl text-[clamp(6rem,22vw,16rem)] leading-[0.85]">404</p>
      <h1 className="display text-4xl md:text-6xl mt-4">This trail goes nowhere</h1>
      <p className="text-ground/90 mt-4 mb-8">The page you asked for doesn't exist or has moved.</p>
      <Link to="/" className="btn btn--signal">
        Back to the start
      </Link>
    </div>
  </main>
);

const App = () => {
  const { authUser, isCheckingAuth, checkAuth } = authState();
  const { pathname } = useLocation();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const isOrganiser = authUser?.userType === "Organiser";
  useEffect(() => {
    const title =
      pathname === "/" && isOrganiser ? "Dashboard" : pathname.startsWith("/eventshow/") ? "Event tickets" : titles[pathname];
    document.title = `${title || "TripOn"} · TripOn`;
  }, [pathname, isOrganiser]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-dvh grid place-items-center bg-board">
        <span className="label">Checking your ticket…</span>
      </div>
    );
  }

  const organiser = authUser?.userType === "Organiser";

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Routes>
        <Route path="/" element={!authUser ? <Navigate to="/login" /> : organiser ? <OrganiserDashboard /> : <Home />} />
        <Route path="/login" element={!authUser ? <Login /> : <Navigate to="/" />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signupO" element={<SignUpOrganiser />} />
        <Route path="/itenary" element={!authUser ? <Login /> : <ItenaryDetail />} />
        <Route path="/itenaryP" element={!authUser ? <Login /> : <ItenaryPage />} />
        <Route path="/organiser" element={organiser ? <OrganiserDashboard /> : <Home />} />
        <Route path="/book" element={!authUser ? <Login /> : <BookingPage />} />
        <Route path="/booksuccess" element={!authUser ? <Login /> : <BookingSuccessful />} />
        <Route path="/eventcreate" element={!authUser ? <Navigate to="/login" /> : organiser ? <EventCreation /> : <Home />} />
        <Route path="/eventshow/:eventId" element={!authUser ? <Navigate to="/login" /> : organiser ? <EventPages /> : <Home />} />
        <Route path="/all-events" element={!authUser ? <Navigate to="/login" /> : organiser ? <AllEvents /> : <Home />} />
        <Route path="/user-book" element={!authUser ? <Login /> : <UserBooking />} />
        <Route path="/my-trips" element={!authUser ? <Login /> : <MyTrip />} />
        <Route path="/user-events" element={!authUser ? <Login /> : <UserEvents />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
