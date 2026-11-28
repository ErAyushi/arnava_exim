const LOGO_URL =
  "https://customer-assets-0z36b82j.emergentagent.net/job_arnava-preview/artifacts/8bc8ada73e4e651c_ChatGPT%20Image%20Sep%2025%2C%202026%20at%2011_03_33%20AM.png";

export const LogoMark = ({ light = false, className = "h-9 w-9" }) => (
  <img
    src={LOGO_URL}
    alt="Arnava Exim logo"
    data-testid="logo-mark"
    className={`${className} rounded-full bg-white object-cover`}
  />
);

export const Logo = ({ light = false }) => (
  <span className="flex items-center" data-testid="brand-logo">
    <LogoMark light={light} className="h-11 w-11" />
  </span>
);
