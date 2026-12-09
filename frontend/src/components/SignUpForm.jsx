import React, { useState } from "react";
import { authState } from "../store/authStore";
import { Button, Field } from "./ui";

const PASSWORD_RULE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

/** Shared by the traveller and organiser sign-ups. `extra` is merged into the payload (e.g. userType). */
const SignUpForm = ({ extra = {}, onDone, submitLabel = "Create account" }) => {
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setformData] = useState({ username: "", fullName: "", email: "", password: "" });
  const { isSigningUp, signup, error } = authState();

  const handleChange = (e) => setformData({ ...formData, [e.target.name]: e.target.value });

  const validateForm = () => {
    const next = {};
    if (!formData.username.trim()) next.username = "Pick a username";
    if (!formData.fullName.trim()) next.fullName = "Enter your full name";
    if (!/\S+@\S+\.\S+/.test(formData.email)) next.email = "Enter a valid email address";
    if (!PASSWORD_RULE.test(formData.password))
      next.password = "At least 6 characters, with a capital letter, a small letter, a number and one of @$!%*?&";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      const success = await signup({ ...formData, ...extra });
      if (success) onDone?.(formData);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-2">
      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
        <Field label="Full name" id="fullName" name="fullName" autoComplete="name" value={formData.fullName} onChange={handleChange} error={errors.fullName} />
        <Field label="Username" id="username" name="username" autoComplete="username" value={formData.username} onChange={handleChange} error={errors.username} />
      </div>
      <Field label="Email" id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} error={errors.email} />
      <Field label="Password" id="password" error={errors.password}>
        <div className="flex items-end gap-3">
          <input
            id="password"
            name="password"
            type={showPass ? "text" : "password"}
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange}
            aria-invalid={errors.password ? "true" : undefined}
            aria-describedby="password-error"
            className="field__input"
          />
          <button type="button" onClick={() => setShowPass((s) => !s)} className="label !text-ink min-h-11 px-1 underline underline-offset-4" aria-pressed={showPass}>
            {showPass ? "Hide" : "Show"}
          </button>
        </div>
      </Field>
      {error && (
        <p role="alert" className="text-stop text-sm">
          {error}
        </p>
      )}
      <Button type="submit" disabled={isSigningUp} block className="mt-3">
        {isSigningUp ? "Sending your code…" : submitLabel}
      </Button>
    </form>
  );
};

export default SignUpForm;
