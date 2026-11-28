const LOGO_URL =
  "https://customer-assets-0z36b82j.emergentagent.net/job_arnava-preview/artifacts/8bc8ada73e4e651c_ChatGPT%20Image%20Sep%2025%2C%202026%20at%2011_03_33%20AM.png";

export const LogoMark = ({ light = false, className = "h-9 w-9" }) => (
  <img
    src={LOGO_URL}
    alt="Arnava Exim logo"
    data-testid="logo-mark"
    className={`${className} shrink-0 rounded-full bg-white object-cover ring-2 ring-amber-400/80 shadow-[0_0_16px_rgba(212,175,55,0.4)]`}
  />
);

export const Logo = ({ light = false }) => (
  <span className="flex items-center gap-2.5" data-testid="brand-logo">
    <LogoMark light={light} className="h-12 w-12" />
    <span className="flex flex-col leading-none">
      <span
        className={`font-display text-sm font-extrabold tracking-[0.18em] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        ARNAVA
      </span>
      <span className="font-mono text-[10px] tracking-[0.42em] text-amber-500">
        EXIM
      </span>
    </span>
  </span>
);
