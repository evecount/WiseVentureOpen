
import type { SVGProps } from "react";

export function WiseVentureLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-label="Wise Venture"
      viewBox="0 0 200 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <text
        x="0"
        y="24"
        fontFamily="Inter, sans-serif"
        fontSize="28"
        fontWeight="900"
        fontStyle="italic"
        letterSpacing="-0.05em"
        fill="currentColor"
      >
        WISE VENTURE
      </text>
    </svg>
  );
}
