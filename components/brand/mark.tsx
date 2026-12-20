import { cn } from "@/lib/utils";

// "terminal" glyph from Lucide (https://lucide.dev), ISC License.
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect width="24" height="24" rx="5" fill="#0e7c86" />
      <g
        transform="translate(12 12) scale(0.66) translate(-12 -12)"
        fill="none"
        stroke="#fff"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19h8" />
        <path d="m4 17 6-6-6-6" />
      </g>
    </svg>
  );
}
