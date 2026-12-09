import React, { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { authState } from "../store/authStore";
import { bookingState } from "../store/bookingStore";
import NavBar from "../components/NavBar";
import { Button, Field, fmtDate, rupees } from "../components/ui";

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { authUser } = authState();
  const { isLoading, error, createBooking, verifyBooking } = bookingState();
  const [formData, setformData] = useState({ seatsNeeded: 1, attendeeDetails: { name: authUser?.fullName || "", Mobile: "" } });
  const [notice, setNotice] = useState("");

  if (!location.state) return <Navigate to="/user-events" replace />;
  const { eventId, eventName, eventImage, price, avilableSeats, eventDate, place } = location.state;

  const totalPrice = formData.seatsNeeded * price;
  const tooMany = formData.seatsNeeded > avilableSeats;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "Mobile" || name === "name") {
      const clean = name === "Mobile" ? value.replace(/\D/g, "") : value;
      setformData({ ...formData, attendeeDetails: { ...formData.attendeeDetails, [name]: clean } });
    }
  };

  const setSeats = (n) => setformData({ ...formData, seatsNeeded: Math.max(1, Math.min(n, Math.max(avilableSeats, 1))) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotice("");
    if (!formData.attendeeDetails.name.trim() || formData.attendeeDetails.Mobile.length !== 10) {
      setNotice("Add the attendee's name and a 10-digit mobile number.");
      return;
    }
    if (tooMany) return;
    const bookingData = { userId: authUser._id, eventId, seatsNeeded: formData.seatsNeeded, attendeeDetails: formData.attendeeDetails };
    const orderData = await createBooking(bookingData);
    if (!orderData) return;
    if (!window.Razorpay) {
      setNotice("Payment could not load. Check your connection and try again.");
      return;
    }
    const rzp = new window.Razorpay({
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: orderData.amount,
      currency: orderData.currency,
      order_id: orderData.orderId,
      name: eventName,
      description: `${formData.seatsNeeded} seat(s)`,
      theme: { color: "#0e0f12" },
      handler: async (response) => {
        const result = await verifyBooking({
          ...bookingData,
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });
        if (result.success) navigate("/booksuccess", { state: { booking: result.booking } });
        else setNotice("We couldn't confirm the payment. If money left your account, it will be refunded.");
      },
    });
    rzp.open();
  };

  return (
    <>
      <NavBar page="explore" />
      <main id="main" className="wrap pt-28 md:pt-36 pb-24 grid gap-10 lg:grid-cols-12 items-start">
        {/* Event stub */}
        <aside className="lg:col-span-5 ticket border-2 border-ink overflow-hidden lg:sticky lg:top-24">
          <img src={eventImage} alt={eventName} className="h-64 md:h-80 w-full object-cover" />
          <div className="p-6">
            <p className="label">Admit {String(formData.seatsNeeded).padStart(2, "0")}</p>
            <h2 className="display text-5xl mt-2">{eventName}</h2>
            <dl className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <dt className="label">Where</dt>
                <dd>{place || "--"}</dd>
              </div>
              <div>
                <dt className="label">When</dt>
                <dd className="mono">{fmtDate(eventDate)}</dd>
              </div>
              <div>
                <dt className="label">Per seat</dt>
                <dd className="mono">{rupees(price)}</dd>
              </div>
              <div>
                <dt className="label">Seats left</dt>
                <dd className="mono">{avilableSeats}</dd>
              </div>
            </dl>
          </div>
        </aside>

        {/* Form */}
        <section className="lg:col-span-6 lg:col-start-7" aria-labelledby="book-title">
          <h1 id="book-title" className="display text-[clamp(3rem,7vw,6rem)]">
            Book seats
          </h1>
          <form onSubmit={handleSubmit} className="mt-10 grid gap-2" noValidate>
            <Field label="Attendee name" id="name" name="name" autoComplete="name" value={formData.attendeeDetails.name} onChange={handleChange} />
            <Field
              label="Mobile number"
              id="Mobile"
              name="Mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              placeholder="10 digits"
              value={formData.attendeeDetails.Mobile}
              onChange={handleChange}
            />

            <fieldset className="mt-2">
              <legend className="field__label mb-3">Seats</legend>
              <div className="flex items-center gap-0 border-2 border-ink w-fit rounded-[2px]">
                <button type="button" onClick={() => setSeats(formData.seatsNeeded - 1)} className="h-14 w-14 text-2xl hover:bg-signal" aria-label="One seat fewer">
                  −
                </button>
                <output className="mono text-3xl w-20 text-center border-x-2 border-ink leading-[3.5rem]" aria-live="polite">
                  {String(formData.seatsNeeded).padStart(2, "0")}
                </output>
                <button type="button" onClick={() => setSeats(formData.seatsNeeded + 1)} className="h-14 w-14 text-2xl hover:bg-signal" aria-label="One seat more">
                  +
                </button>
              </div>
              {tooMany && <p className="field__error mt-2">Only {avilableSeats} seats are left.</p>}
            </fieldset>

            <div className="mt-10 border-y-2 border-ink py-5 flex items-baseline justify-between">
              <span className="label">Total</span>
              <span className="mono text-4xl font-medium">{rupees(totalPrice)}</span>
            </div>

            {(notice || error) && (
              <p role="alert" className="text-stop text-sm">
                {notice || error}
              </p>
            )}

            <Button type="submit" block disabled={isLoading || tooMany || avilableSeats <= 0} className="mt-4">
              {isLoading ? "Opening payment…" : `Pay ${rupees(totalPrice)}`}
            </Button>
            <p className="label mt-2">Secure payment by Razorpay</p>
          </form>
        </section>
      </main>
    </>
  );
};

export default BookingPage;
