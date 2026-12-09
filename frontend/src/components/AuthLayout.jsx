import React from "react";
import NavBar from "./NavBar";
import SplitFlap from "./SplitFlap";

/** Left: dark board with a flap word. Right: the form on paper. */
const AuthLayout = ({ word, kicker, title, intro, children, aside }) => (
  <>
    <NavBar page="auth" />
    <main id="main" className="min-h-dvh grid lg:grid-cols-2">
      <section className="on-board bg-board text-paper pt-28 pb-12 px-5 md:px-10 lg:px-14 flex flex-col justify-between gap-12">
        <div>
          <p className="label mb-6">{kicker}</p>
          <SplitFlap word={word} cells={word.length > 7 ? word.length : 7} label="Board" className="[--flap-w:clamp(26px,5.6vw,64px)] [--flap-gap:5px]" />
        </div>
        {aside}
      </section>
      <section className="px-5 md:px-10 lg:px-16 pt-12 lg:pt-32 pb-16 flex flex-col">
        <div className="w-full max-w-md">
          <h1 className="display text-[clamp(3rem,6vw,5.5rem)]">{title}</h1>
          {intro && <p className="mt-4 text-muted">{intro}</p>}
          <div className="mt-10">{children}</div>
        </div>
      </section>
    </main>
  </>
);

export default AuthLayout;
