export default function OrbitLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Diamond */}
      <rect
        x="6"
        y="6"
        width="20"
        height="20"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        transform="rotate(45 16 16)"
        style={{ transformOrigin: "16px 16px" }}
      />
      {/* Inner Small Diamond */}
      <rect
        x="13"
        y="13"
        width="6"
        height="6"
        fill="currentColor"
        transform="rotate(45 16 16)"
        style={{ transformOrigin: "16px 16px" }}
      />
    </svg>
  );
}
