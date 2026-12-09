import React, { useState } from "react";
import { itenaryState } from "../store/itenaryStore";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui";

const getBudgetCategory = (budget) => {
  const value = Number(budget);
  if (!value) return "";
  if (value < 10000) return "Low";
  if (value <= 60000) return "Medium";
  return "High";
};

// Backend expects "MM DD YYYY"
const formatDate = (dateString) => {
  if (!dateString) return "";
  const d = new Date(dateString);
  return `${String(d.getMonth() + 1).padStart(2, "0")} ${String(d.getDate()).padStart(2, "0")} ${d.getFullYear()}`;
};

const nights = (a, b) => {
  if (!a || !b) return null;
  const n = Math.round((new Date(b) - new Date(a)) / 86400000);
  return n >= 0 ? n + 1 : null;
};

/** The paper ticket on the home board. Reports the typed destination so the board can flip to it. */
const ItenaryCreation = ({ onDestinationChange }) => {
  const { itenaryCreate, isItenaryCreating, error, setSelectedItenary } = itenaryState();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ destination: "", startDate: "", endDate: "", budget: "", budgetCategory: "" });

  const handleChange = (e) => {
    const { name } = e.target;
    const value = name === "budget" ? e.target.value.replace(/\D/g, "") : e.target.value;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "budget" && { budgetCategory: getBudgetCategory(value) }),
    }));
    if (name === "destination") onDestinationChange?.(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const created = await itenaryCreate({
      ...formData,
      startDate: formatDate(formData.startDate),
      endDate: formatDate(formData.endDate),
    });
    if (created) {
      setSelectedItenary(created);
      navigate("/itenaryP", { state: { itenary: created }, replace: true });
    }
  };

  const days = nights(formData.startDate, formData.endDate);
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="ticket w-full" style={{ "--notch-bg": "var(--color-board)" }}>
      <div className="flex items-center justify-between px-6 pt-5 pb-4">
        <p className="label !text-ink">Trip request</p>
        <p className="label">Single · Gemini</p>
      </div>

      {isItenaryCreating ? (
        <div className="ticket__perf px-6 py-12" role="status" aria-live="polite">
          <p className="display text-5xl">Planning</p>
          <p className="mt-3 text-muted">
            Working out each day for {formData.destination || "your trip"}, then finding photos for every stop. This can take a
            little while, so keep this tab open.
          </p>
          <span className="dots mt-6 text-ink" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="ticket__perf px-6 pt-6 pb-6 grid gap-2">
          <div className="field">
            <label htmlFor="destination" className="field__label">
              To
            </label>
            <input
              id="destination"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="Jaipur"
              autoComplete="off"
              className="field__input display !text-4xl !font-extrabold !normal-case tracking-normal"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-5 mt-4">
            <div className="field">
              <label htmlFor="startDate" className="field__label">
                Leaving
              </label>
              <input id="startDate" type="date" name="startDate" min={today} value={formData.startDate} onChange={handleChange} className="field__input mono !text-base" required />
            </div>
            <div className="field">
              <label htmlFor="endDate" className="field__label">
                Back
              </label>
              <input
                id="endDate"
                type="date"
                name="endDate"
                min={formData.startDate || today}
                value={formData.endDate}
                onChange={handleChange}
                className="field__input mono !text-base"
                required
              />
            </div>
          </div>
          <div className="field mt-4">
            <label htmlFor="budget" className="field__label">
              Budget for the whole trip
            </label>
            <div className="flex items-baseline gap-2 border-b-2 border-ink focus-within:border-signal">
              <span className="mono text-lg">₹</span>
              <input
                id="budget"
                name="budget"
                inputMode="numeric"
                value={formData.budget}
                onChange={handleChange}
                placeholder="25000"
                className="field__input mono !border-0 !shadow-none"
                required
              />
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <dt className="label">Days</dt>
              <dd className="mono text-2xl">{days ? String(days).padStart(2, "0") : "--"}</dd>
            </div>
            <div>
              <dt className="label">Budget class</dt>
              <dd className="mono text-2xl">{formData.budgetCategory || "--"}</dd>
            </div>
          </dl>

          {error && (
            <p role="alert" className="text-stop text-sm mt-2">
              {error}
            </p>
          )}

          <Button type="submit" disabled={isItenaryCreating} block className="mt-4">
            Print my itinerary
          </Button>
        </form>
      )}
    </div>
  );
};

export default ItenaryCreation;
