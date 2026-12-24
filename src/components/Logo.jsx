import { Link } from "react-router";

export default function Logo() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="ImportHub home">
      <svg viewBox="0 0 34 26" className="h-7 w-9" aria-hidden="true">
        <path fill="var(--signal)" d="M0 0h21v12H0z" />
        <path fill="var(--brand)" d="M12 14h22v12H12z" />
        <path
          stroke="var(--page)"
          strokeOpacity=".55"
          strokeWidth="1.5"
          d="M5.500 2.500v7M10.500 2.500v7M15.500 2.500v7M17.500 16.500v7M23 16.500v7M28.500 16.500v7"
        />
      </svg>
      <span className="text-xl font-bold tracking-tight" style={{ fontStretch: "112%" }}>
        ImportHub
      </span>
    </Link>
  );
}
