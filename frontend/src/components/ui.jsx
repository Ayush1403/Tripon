import { Link } from "react-router-dom";

/** Label that rolls up and is replaced by itself on hover (the "flip" verb). */
export const Flip = ({ children }) => (
  <span className="flip" aria-hidden="false">
    <span data-label={typeof children === "string" ? children : ""}>{children}</span>
  </span>
);

export const Button = ({ children, variant = "", size = "", block = false, className = "", ...props }) => (
  <button
    className={`btn ${variant && `btn--${variant}`} ${size && `btn--${size}`} ${block ? "btn--block" : ""} ${className}`}
    {...props}
  >
    {typeof children === "string" ? <Flip>{children}</Flip> : children}
  </button>
);

export const ButtonLink = ({ children, to, variant = "", size = "", className = "", ...props }) => (
  <Link
    to={to}
    className={`btn ${variant && `btn--${variant}`} ${size && `btn--${size}`} ${className}`}
    {...props}
  >
    {typeof children === "string" ? <Flip>{children}</Flip> : children}
  </Link>
);

export const Field = ({ label, id, error, boxed = false, className = "", children, ...input }) => (
  <div className={`field ${boxed ? "field--boxed" : ""} ${className}`}>
    <label htmlFor={id} className="field__label">
      {label}
    </label>
    {children || (
      <input
        id={id}
        className="field__input"
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
      />
    )}
    <p id={`${id}-error`} className="field__error" role={error ? "alert" : undefined}>
      {error || ""}
    </p>
  </div>
);

export const Segmented = ({ label, value, onChange, options }) => (
  <div className="segmented" role="group" aria-label={label}>
    {options.map((o) => (
      <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
        {o.label}
      </button>
    ))}
  </div>
);

export const Loading = ({ children = "Loading" }) => (
  <div className="flex items-center gap-3 py-24 justify-center label" role="status">
    <span className="dots" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
    {children}
  </div>
);

/** Page head: big condensed title on the left, a mono count plate on the right. */
export const PageHead = ({ kicker, title, count, children }) => (
  <header className="wrap pt-32 md:pt-40 pb-10">
    <div className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-ink pb-6">
      <div>
        {kicker && <p className="label mb-3">{kicker}</p>}
        <h1 className="display text-[clamp(3.25rem,9vw,8.5rem)]">{title}</h1>
      </div>
      {count !== undefined && (
        <p className="mono text-[clamp(2.5rem,6vw,5rem)] leading-none font-medium" aria-label={`${count} total`}>
          {String(count).padStart(2, "0")}
        </p>
      )}
    </div>
    {children && <div className="mt-6 flex flex-wrap items-center justify-between gap-4">{children}</div>}
  </header>
);

export const SearchInput = ({ id, label, ...props }) => (
  <div className="relative w-full md:w-96">
    <label htmlFor={id} className="sr-only">
      {label}
    </label>
    <input
      id={id}
      type="search"
      className="w-full min-h-12 pl-3 pr-3 bg-paper border-2 border-ink rounded-[2px] outline-none focus:shadow-[0_0_0_3px_var(--color-signal)]"
      {...props}
    />
  </div>
);

export const Empty = ({ title, children, action }) => (
  <div className="border-2 border-dashed border-line px-6 py-16 md:py-24 text-center">
    <p className="display text-5xl md:text-6xl mb-4">{title}</p>
    {children && <p className="text-muted max-w-md mx-auto mb-8">{children}</p>}
    {action}
  </div>
);

/** One line of figures, like the summary strip under a timetable. */
export const FigureStrip = ({ items }) => (
  <dl className="grid grid-cols-2 md:grid-cols-[repeat(var(--n),minmax(0,1fr))] border-y-2 border-ink" style={{ "--n": items.length }}>
    {items.map((it, i) => (
      <div key={it.label} className={`py-5 pr-4 ${i > 0 ? "md:border-l-2 md:pl-5 border-ink" : ""}`}>
        <dt className="label">{it.label}</dt>
        <dd className="mono text-3xl md:text-4xl font-medium mt-1 truncate">{it.value}</dd>
      </div>
    ))}
  </dl>
);

export const rupees = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

/** Dates in this app come as ISO strings or "MM DD YYYY". Show "12 Mar 2026" or the raw value. */
export const fmtDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d)) return String(value);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};
