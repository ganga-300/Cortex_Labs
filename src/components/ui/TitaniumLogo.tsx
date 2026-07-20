// Diamond/hexagon logo SVG for TITANIUM.AI brand mark
interface TitaniumLogoProps {
  className?: string;
}

export default function TitaniumLogo({ className = "w-8 h-8" }: TitaniumLogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer square rotated 45deg */}
      <rect
        x="4"
        y="4"
        width="24"
        height="24"
        rx="1"
        stroke="#111111"
        strokeWidth="2.5"
        fill="none"
        transform="rotate(45 16 16)"
        style={{ transformOrigin: "16px 16px" }}
      />
      {/* Inner T shape */}
      <path
        d="M11 13H21M16 13V21"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
