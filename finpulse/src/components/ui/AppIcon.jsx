import "./AppIcon.css";

// Each key represents an icon name for shell
// Each value contains the SVG path for that icon key
const ICON_PATHS = {
  dashboard: "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z",

  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",

  users:
    "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",

  calendar: "M3 4h18v18H3zM16 2v4M8 2v4M3 10h18",

  // Currency symbol
  rupee: (
    <>
      <path d="M6 4h12M6 8h12" />
      <path d="M7 4c5.5 0 8 1.5 8 4s-2.5 4-8 4h-.5L15 20" />
    </>
  ),

  // Banknote / cash
  cash: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M7 9h.01M17 15h.01" />
    </>
  ),

  // Wallet
  wallet: (
    <>
      <path d="M4 7V6a2 2 0 0 1 2-2h12" />
      <path d="M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1Z" />
      <path d="M16 13h5" />
      <circle cx="16" cy="13" r=".5" />
    </>
  ),

  // Stack of coins
  coins: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v5c0 1.7 3.6 3 8 3 1.5 0 2.9-.2 4.1-.5" />
      <path d="M20 5v5c0 1.7-3.6 3-8 3" />
      <path d="M4 10v5c0 1.7 3.6 3 8 3 1.5 0 2.9-.2 4.1-.5" />
      <path d="M20 10v5c0 1.7-3.6 3-8 3" />
    </>
  ),

  // Bank / financial institution
  bank: (
    <>
      <path d="m3 9 9-5 9 5" />
      <path d="M4 10h16M5 10v8M10 10v8M14 10v8M19 10v8" />
      <path d="M3 20h18M4 18h16" />
    </>
  ),

  // Credit card
  "credit-card": (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h3" />
    </>
  ),

  // Transaction receipt
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),

  // Positive insight
  "check-circle": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),

  // Expense / outgoing trend
  "trending-down": (
    <>
      <path d="m3 7 6 6 4-4 8 8" />
      <path d="M15 17h6v-6" />
    </>
  ),

  // Income / upward trend
  "trending-up": (
    <>
      <path d="m3 17 6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </>
  ),

  wallet:
    "M21 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16v-5M18 12a2 2 0 0 0 0 4h4v-4z",

  landmark: "M2 8L12 3L22 8H2Z M4 10V19 M9 10V19 M15 10V19 M20 10V19 M2 21H22",

  chart: "M18 20V10M12 20V4M6 20v-6",

  heart:
    "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z",

  target:
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",

  trend: "M23 6l-9.5 9.5-5-5L1 18M17 6h6v6",

  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",

  menu: "M3 12h18M3 6h18M3 18h18",

  close: "M18 6L6 18M6 6l12 12",

  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",

  alert:
    "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",

  info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01",

  sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",

  moon: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",

  chevron: "M6 9l6 6 6-6",

  inbox:
    "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
};

function AppIcon({ name, size = 20, strokeWidth = 2, className = "" }) {
  // Find the requested icon's path
  // Use default info icon if name does not exist
  const path = ICON_PATHS[name] ?? ICON_PATHS.info;

  // ?? means use the right-hand value only when left-hand value if null or undefined

  return (
    <svg
      className={`app-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
      {/* This will insert the SVG path string for that icon in the SVG element */}
    </svg>
  );
}

export default AppIcon;
