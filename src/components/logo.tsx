
import type { SVGProps } from "react";

export function WiseVentureLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-label="Wise Venture"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32 0H40L32 8L24 0H32ZM24 10L32 18H40L32 10L24 18H16L24 10Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M26 21L34 29H40L32 21L24 29H18L26 21Z"
        fill="currentColor"
      />
    </svg>
  );
}
