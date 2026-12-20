import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect
        x="0.5"
        y="0.5"
        width="63"
        height="63"
        rx="15"
        fill="#0F1B2D"
        className="stroke-transparent dark:stroke-strong"
      />
      <path
        d="M24 13v38"
        stroke="#3BB3BC"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="23" r="6.5" fill="#E07A3F" />
      <circle cx="24" cy="42" r="4.5" fill="#3BB3BC" />
      <path
        d="M35 23h16M35 42h11"
        stroke="#E6EBEF"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
