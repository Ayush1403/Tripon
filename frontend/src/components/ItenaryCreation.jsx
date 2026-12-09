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

/** The trip request card under the home hero. Reports the typed destination so the headline can follow it. */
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
    <div className="rounded-[28px] md:rounded-[36px] bg-ground text-ink p-6 md:p-8 shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <h2 className="display text-3xl md:text-4xl">Plan a trip</h2>
        <p className="label">Day by day · made with Gemini</p>
      </div>

      {isItenaryCreating ? (
        <div className="py-8 text-center" role="status" aria-live="polite">
          <span className="dots text-leaf" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <p className="display text-5xl mt-4">
            Planning <span className="hl">{formData.destination || "your trip"}</span>
          </p>
          <p className="mt-3 text-muted max-w-lg mx-auto">
            Working out each day, then finding a photo for every stop. This can take a little while, so keep this tab open.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.1fr]">
            <div className="field sm:col-span-2 lg:col-span-1">
              <label htmlFor="destination" className="field__label">
                Where to?
              </label>
              <input
                id="destination"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="Jaipur"
                autoComplete="off"
                className="field__input display !text-4xl tracking-normal"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="startDate" className="field__label">
                Leaving
              </label>
              <input id="startDate" type="date" name="startDate" min={today} value={formData.startDate} onChange={handleChange} className="field__input !text-base" required />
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
                className="field__input !text-base"
                required
              />
            </div>
            <div className="field sm:col-span-2 lg:col-span-1">
              <label htmlFor="budget" className="field__label">
                Budget, whole trip
              </label>
              <div className="flex items-baseline gap-2 border-b-2 border-ink focus-within:border-leaf">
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
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <dl className="flex gap-3">
              <div className="rounded-full bg-paper px-4 py-2 flex items-baseline gap-2">
                <dt className="label">Days</dt>
                <dd className="mono text-xl">{days ? String(days).padStart(2, "0") : "--"}</dd>
              </div>
              <div className="rounded-full bg-paper px-4 py-2 flex items-baseline gap-2">
                <dt className="label">Budget</dt>
                <dd className="mono text-xl">{formData.budgetCategory || "--"}</dd>
              </div>
            </dl>
            <Button type="submit" disabled={isItenaryCreating} className="w-full sm:w-auto">
              Make my itinerary
            </Button>
          </div>

          {error && (
            <p role="alert" className="text-stop text-sm mt-3">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
};

export default ItenaryCreation;
