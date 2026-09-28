import { cn } from "@/shared/lib/utils";

export function FootballFigures({
  className,
  primary = "#ffffff",
  secondary = "#d9ff3f",
}: {
  className?: string;
  primary?: string;
  secondary?: string;
}) {
  return (
    <svg
      viewBox="0 0 760 520"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      <g opacity=".92">
        <circle cx="470" cy="94" r="48" fill={secondary} />
        <path
          d="M407 158c40-33 88-33 128 0l54 172-83 22-18 139h-48l-6-139-75-22z"
          fill={primary}
        />
        <path
          d="m414 174-105 145m217-145 105 145"
          stroke={primary}
          strokeWidth="38"
          strokeLinecap="round"
        />
        <path
          d="m455 489-62 28m92-28 62 28"
          stroke={primary}
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path d="M423 185h95" stroke={secondary} strokeWidth="12" />
        <text
          x="470"
          y="302"
          textAnchor="middle"
          fontFamily="Arial"
          fontSize="88"
          fontWeight="900"
          fill={secondary}
        >
          10
        </text>
      </g>
      <g opacity=".32" transform="translate(-215 92) scale(.78)">
        <circle cx="470" cy="94" r="48" fill={primary} />
        <path
          d="M407 158c40-33 88-33 128 0l54 172-83 22-18 139h-48l-6-139-75-22z"
          fill={secondary}
        />
        <path
          d="m414 174-105 145m217-145 105 145"
          stroke={secondary}
          strokeWidth="38"
          strokeLinecap="round"
        />
        <path
          d="m455 489-62 28m92-28 62 28"
          stroke={secondary}
          strokeWidth="28"
          strokeLinecap="round"
        />
      </g>
      <circle
        cx="690"
        cy="448"
        r="35"
        fill="none"
        stroke={secondary}
        strokeWidth="5"
        opacity=".65"
      />
      <path
        d="m674 420 16 28 30-4m-30 4-12 32"
        stroke={secondary}
        strokeWidth="4"
        opacity=".65"
      />
    </svg>
  );
}
