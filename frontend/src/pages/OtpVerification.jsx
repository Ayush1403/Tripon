import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authState } from "../store/authStore";
import { Button } from "../components/ui";

const LENGTH = 5;

const OtpVerification = ({ username, email }) => {
  const [digits, setDigits] = useState(Array(LENGTH).fill(""));
  const [localError, setLocalError] = useState("");
  const [resendTimer, setResendTimer] = useState(30);
  const { verifyy, isVerifying, error, authUser } = authState();
  const navigate = useNavigate();
  const inputs = useRef([]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  useEffect(() => inputs.current[0]?.focus(), []);

  const setAt = (i, v) => {
    const clean = v.replace(/\D/g, "");
    if (clean.length > 1) {
      // pasted code
      const next = clean.slice(0, LENGTH).split("");
      setDigits(Array.from({ length: LENGTH }, (_, k) => next[k] || ""));
      inputs.current[Math.min(next.length, LENGTH) - 1]?.focus();
      return;
    }
    setDigits((d) => d.map((x, k) => (k === i ? clean : x)));
    if (clean && i < LENGTH - 1) inputs.current[i + 1]?.focus();
  };

  const onKeyDown = (i, e) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) inputs.current[i - 1]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otp = digits.join("");
    if (otp.length < 4) {
      setLocalError("Enter the code from your email");
      return;
    }
    setLocalError("");
    const success = await verifyy({ username: authUser?.username || username, otp });
    if (success) navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="text-muted">
        We sent a {LENGTH}-digit code to <span className="text-ink font-medium">{authUser?.email || email}</span>. It expires in 10
        minutes.
      </p>
      <fieldset className="mt-8">
        <legend className="field__label mb-3">Verification code</legend>
        <div className="flex gap-2">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => (inputs.current[i] = el)}
              value={d}
              onChange={(e) => setAt(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${i + 1}`}
              className="h-16 w-12 sm:w-14 text-center display !text-4xl bg-board text-signal rounded-[3px] outline-none focus:shadow-[0_0_0_3px_var(--color-signal)]"
            />
          ))}
        </div>
      </fieldset>
      {(localError || error) && (
        <p role="alert" className="text-stop text-sm mt-3">
          {localError || error}
        </p>
      )}
      <Button type="submit" disabled={isVerifying} block className="mt-8">
        {isVerifying ? "Verifying…" : "Verify and continue"}
      </Button>
      <button
        type="button"
        onClick={() => setResendTimer(30)}
        disabled={resendTimer > 0}
        className="mt-4 min-h-11 text-[15px] underline underline-offset-4 disabled:no-underline disabled:text-muted"
      >
        {resendTimer > 0 ? `Resend code in ${resendTimer}s` : "Resend code"}
      </button>
    </form>
  );
};

export default OtpVerification;
