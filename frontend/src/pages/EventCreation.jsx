import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import { EventStub } from "../components/Timetable";
import { Button, PageHead } from "../components/ui";
import { eventState } from "../store/eventStore";
import Foot from "./Foot";

const today = new Date().toISOString().split("T")[0];

const EventCreation = () => {
  const { isCreating, createUserEvent, error } = eventState();
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState("");
  const [problem, setProblem] = useState("");
  const [formData, setformData] = useState({
    eventName: "",
    organiserName: "",
    eventImage: "",
    eventDate: "",
    place: "",
    avilableSeats: 50,
    price: "",
  });

  const handleChange = (e) => {
    const { name } = e.target;
    const value = ["price", "avilableSeats"].includes(name) ? e.target.value.replace(/\D/g, "") : e.target.value;
    setformData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setformData((prev) => ({ ...prev, eventImage: file }));
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!(formData.eventImage instanceof File)) return setProblem("Add a cover image. Travellers see it on the event ticket.");
    if (Number(formData.avilableSeats) < 1) return setProblem("An event needs at least one seat.");
    setProblem("");
    const success = await createUserEvent(formData);
    if (success) navigate("/all-events");
  };

  const preview = {
    eventName: formData.eventName || "Your event name",
    organiserName: formData.organiserName || "Organiser",
    place: formData.place || "City",
    price: formData.price || 0,
    avilableSeats: Number(formData.avilableSeats) || 0,
    eventDate: formData.eventDate,
    eventImage: imagePreview || "/images/hero-bg.jpg",
  };

  return (
    <>
      <NavBar page="organise" />
      <main id="main" className="pb-8">
        <PageHead kicker="List something fun" title="New event" />

        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10 items-start">
          <form onSubmit={handleSubmit} className="lg:col-span-7 ticket" style={{ "--notch-bg": "var(--color-ground)" }} noValidate={false}>
            <div className="flex items-center justify-between px-6 md:px-8 pt-5 pb-4">
              <p className="label !text-ink">Event notice</p>
              <p className="label">Shown to travellers in {formData.place || "your city"}</p>
            </div>

            <div className="ticket__perf px-6 md:px-8 py-8 grid gap-8">
              <div>
                <p className="field__label mb-3">Cover image</p>
                <label
                  htmlFor="image"
                  className="group relative grid place-items-center aspect-[16/7] overflow-hidden border-2 border-dashed border-line hover:border-ink focus-within:border-ink cursor-pointer rounded-2xl bg-ground"
                >
                  {imagePreview ? (
                    <>
                      <img src={imagePreview} alt="Selected cover" className="absolute inset-0 h-full w-full object-cover" />
                      <span className="relative plate plate--ink">Change image</span>
                    </>
                  ) : (
                    <span className="text-center px-6">
                      <span className="display text-3xl block">Add a cover image</span>
                      <span className="text-muted text-sm">JPG or PNG, landscape works best</span>
                    </span>
                  )}
                  <input type="file" id="image" onChange={handleImageUpload} accept="image/*" name="eventImage" className="sr-only" />
                </label>
              </div>

              <div className="field">
                <label htmlFor="eventName" className="field__label">
                  Event name
                </label>
                <input
                  id="eventName"
                  name="eventName"
                  value={formData.eventName}
                  onChange={handleChange}
                  placeholder="Old City Food Walk"
                  autoComplete="off"
                  className="field__input display !text-4xl !font-extrabold !normal-case tracking-normal"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="field">
                  <label htmlFor="organiserName" className="field__label">
                    Organiser
                  </label>
                  <input id="organiserName" name="organiserName" value={formData.organiserName} onChange={handleChange} placeholder="Pink City Events" className="field__input" required />
                </div>
                <div className="field">
                  <label htmlFor="place" className="field__label">
                    City
                  </label>
                  <input id="place" name="place" value={formData.place} onChange={handleChange} placeholder="Jaipur" className="field__input" required />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div className="field col-span-2 sm:col-span-1">
                  <label htmlFor="eventDate" className="field__label">
                    Date
                  </label>
                  <input id="eventDate" type="date" name="eventDate" min={today} value={formData.eventDate} onChange={handleChange} className="field__input mono !text-base" required />
                </div>
                <div className="field">
                  <label htmlFor="price" className="field__label">
                    Price per seat
                  </label>
                  <div className="flex items-baseline gap-2 border-b-2 border-ink focus-within:border-signal">
                    <span className="mono text-lg">₹</span>
                    <input id="price" name="price" inputMode="numeric" value={formData.price} onChange={handleChange} placeholder="650" className="field__input mono !border-0 !shadow-none" required />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="avilableSeats" className="field__label">
                    Seats
                  </label>
                  <input id="avilableSeats" name="avilableSeats" inputMode="numeric" value={formData.avilableSeats} onChange={handleChange} className="field__input mono" required />
                </div>
              </div>

              {(problem || error) && (
                <p role="alert" className="border-2 border-stop text-stop px-4 py-3">
                  {problem || error}
                </p>
              )}

              <Button type="submit" disabled={isCreating} block>
                {isCreating ? "Posting" : "Post this event"}
              </Button>
            </div>
          </form>

          <aside aria-label="Preview" className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="label mb-4">How travellers see it</p>
            <EventStub event={preview} action={<span className="btn btn--sm pointer-events-none" aria-hidden="true">Book</span>} />
            <p className="text-muted text-sm mt-4 max-w-sm">
              It appears on the Events page and on the itinerary of anyone planning a trip to {formData.place || "this city"}.
            </p>
          </aside>
        </div>
      </main>
      <Foot />
    </>
  );
};

export default EventCreation;
