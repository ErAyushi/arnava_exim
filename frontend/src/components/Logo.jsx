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
  <span className="flex items-center gap-3" data-testid="brand-logo">
    <img
      src={LOGO_URL}
      alt="Arnava Exim logo"
      data-testid="header-logo-img"
      className={
        light
          ? "h-12 w-12 shrink-0 rounded-full bg-white object-cover"
          : "h-10 w-10 shrink-0 object-contain"
      }
    />
    <span className="flex flex-col justify-center leading-none">
      <span
        className={`font-display text-sm font-extrabold tracking-[0.18em] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        ARNAVA
      </span>
      <span className="mt-1 font-mono text-[10px] tracking-[0.42em] text-emerald-500">
        EXIM
      </span>
    </span>
  </span>
);
