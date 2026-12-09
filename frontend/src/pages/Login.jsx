import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authState } from "../store/authStore";
import AuthLayout from "../components/AuthLayout";
import { Button, Field } from "../components/ui";

const Login = () => {
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [formData, setformData] = useState({ username: "", password: "" });
  const navigate = useNavigate();
  const { error, isLoggingIn, login } = authState();

  const handleChange = (e) => setformData({ ...formData, [e.target.name]: e.target.value });

  const validateForm = () => {
    const next = {};
    if (!formData.username.trim()) next.username = "Enter your username";
    if (!formData.password.trim()) next.password = "Enter your password";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      await login(formData);
      if (authState.getState().authUser) navigate("/");
    }
  };

  return (
    <AuthLayout
      word="Hello again"
      kicker="Welcome back"
      title="Log in"
      intro="Pick up where you left off: your trips, your tickets, your events."
      aside={
        <p className="text-[#dbe4d6] max-w-sm">
          Organisers use the same login. Your dashboard opens automatically.
        </p>
      }
    >
      <form noValidate onSubmit={handleSubmit} className="grid gap-3">
        <Field label="Username" id="username" name="username" autoComplete="username" value={formData.username} onChange={handleChange} error={errors.username} />
        <Field label="Password" id="password" error={errors.password}>
          <div className="flex items-end gap-3">
            <input
              id="password"
              name="password"
              type={showPass ? "text" : "password"}
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              aria-invalid={errors.password ? "true" : undefined}
              className="field__input"
            />
            <button type="button" onClick={() => setShowPass((s) => !s)} className="label !text-ink min-h-11 px-1 underline underline-offset-4" aria-pressed={showPass}>
              {showPass ? "Hide" : "Show"}
            </button>
          </div>
        </Field>
        {error && (
          <p role="alert" className="text-stop text-sm -mt-1">
            {error}
          </p>
        )}
        <Button type="submit" disabled={isLoggingIn} block className="mt-4">
          {isLoggingIn ? "Checking…" : "Log in"}
        </Button>
      </form>
      <div className="mt-10 pt-6 border-t-2 border-ink grid gap-2 text-[15px]">
        <p>
          New to TripOn?{" "}
          <Link to="/signup" className="link">
            Create an account
          </Link>
        </p>
        <p>
          Running events?{" "}
          <Link to="/signupO" className="link">
            Sign up as an organiser
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
