import React, { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import SignUpForm from "../components/SignUpForm";
import OtpVerification from "./OtpVerification";

const SignUp = () => {
  const [sent, setSent] = useState(null);

  return (
    <AuthLayout
      word={sent ? "Check your mail" : "Start exploring"}
      kicker="New traveller"
      title={sent ? "Check your email" : "Sign up"}
      intro={sent ? null : "One account for every trip you plan and every ticket you book."}
      aside={
        <ol className="grid gap-3 max-w-sm text-[#dbe4d6]">
          {["Create your account", "Confirm the 5-digit code we email you", "Plan your first trip"].map((s, i) => (
            <li key={s} className="grid grid-cols-[2.5rem_1fr] border-t border-ground/30 pt-3">
              <span className="mono text-signal">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </li>
          ))}
        </ol>
      }
    >
      {sent ? (
        <OtpVerification username={sent.username} email={sent.email} />
      ) : (
        <>
          <SignUpForm onDone={setSent} />
          <div className="mt-10 pt-6 border-t-2 border-ink grid gap-2 text-[15px]">
            <p>
              Already have an account?{" "}
              <Link to="/login" className="link">
                Log in
              </Link>
            </p>
            <p>
              Selling tickets?{" "}
              <Link to="/signupO" className="link">
                Organiser sign up
              </Link>
            </p>
          </div>
        </>
      )}
    </AuthLayout>
  );
};

export default SignUp;
