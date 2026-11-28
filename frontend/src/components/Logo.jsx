const LOGO_URL =
  "https://customer-assets-0z36b82j.emergentagent.net/job_arnava-preview/artifacts/8bc8ada73e4e651c_ChatGPT%20Image%20Sep%2025%2C%202026%20at%2011_03_33%20AM.png";

export const LogoMark = ({ light = false, className = "h-9 w-9" }) => (
  <img
    src={LOGO_URL}
    alt="Arnava Exim logo"
    data-testid="logo-mark"
    className={`${className} shrink-0 rounded-full bg-white object-cover`}
  />
);

export const Logo = ({ light = false }) => (
  <span className="flex items-center gap-2.5" data-testid="brand-logo">
    <img
      src={LOGO_URL}
      alt="Arnava Exim logo"
      data-testid="header-logo-img"
      className={`h-12 w-12 shrink-0 object-cover ${light ? "rounded-full bg-white" : ""}`}
    />
    <span className="flex flex-col leading-none">
      <span
        className={`font-display text-sm font-extrabold tracking-[0.18em] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        ARNAVA
      </span>
      <span className="font-mono text-[10px] tracking-[0.42em] text-emerald-500">
        EXIM
      </span>
    </span>
  </span>
);
