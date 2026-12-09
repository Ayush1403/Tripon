import React from "react";
import NavBar from "./NavBar";

/** Left: a photo card with a big word over it. Right: the form on cream. */
const AuthLayout = ({ word, kicker, title, intro, children, aside, image = "/images/stock/auth-munnar.jpg" }) => (
  <>
    <NavBar page="auth" />
    <main id="main" className="min-h-dvh grid lg:grid-cols-2 gap-3 p-3 pt-[88px] lg:pt-3">
      <section className="on-board relative isolate overflow-hidden rounded-[32px] text-ground px-6 md:px-10 lg:px-14 pt-16 lg:pt-32 pb-10 flex flex-col justify-between gap-12 min-h-[360px]">
        <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,34,30,.2)_0%,rgba(34,60,54,.88)_100%)]" />
        <div>
          <p className="plate mb-5">{kicker}</p>
          <p aria-hidden="true" className="display hl text-[clamp(3.5rem,8vw,7.5rem)] [text-shadow:0_4px_30px_rgba(0,0,0,.35)] break-words">
            {word}
          </p>
        </div>
        <div className="text-ground/90">{aside}</div>
      </section>
      <section className="px-5 md:px-10 lg:px-16 pt-10 lg:pt-36 pb-16 flex flex-col">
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
