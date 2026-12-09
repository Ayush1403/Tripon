import React, { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import SignUpForm from "../components/SignUpForm";
import OtpVerification from "./OtpVerification";

const SignUpOrganiser = () => {
  const [sent, setSent] = useState(null);

  return (
    <AuthLayout
      word={sent ? "Check your mail" : "Fill every seat"}
      kicker="For organisers"
      title={sent ? "Check your email" : "Sell your event"}
      intro={sent ? null : "List an event, set the seats and the price, and see every ticket as it sells."}
      aside={
        <dl className="grid grid-cols-2 gap-6 max-w-sm">
          <div className="border-t border-ground/30 pt-3">
            <dt className="label">Payments</dt>
            <dd className="mt-1">Razorpay checkout</dd>
          </div>
          <div className="border-t border-ground/30 pt-3">
            <dt className="label">Shown to</dt>
            <dd className="mt-1">Travellers planning that city</dd>
          </div>
        </dl>
      }
    >
      {sent ? (
        <OtpVerification username={sent.username} email={sent.email} />
      ) : (
        <>
          <SignUpForm extra={{ userType: "Organiser" }} onDone={setSent} submitLabel="Create organiser account" />
          <p className="mt-10 pt-6 border-t-2 border-ink text-[15px]">
            Travelling instead?{" "}
            <Link to="/signup" className="link">
              Traveller sign up
            </Link>
          </p>
        </>
      )}
    </AuthLayout>
  );
};

export default SignUpOrganiser;
