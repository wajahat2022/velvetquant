import Link from "next/link";

export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="VelvetQuant Home"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="8"
          fill="#111111"
          stroke="#262626"
          strokeWidth="1.5"
        />
        <path
          d="M9 24L14.5 16.5L19.5 20.5L27 11"
          stroke="#FFD400"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27" cy="11" r="2.5" fill="#FFD400" />
        <path
          d="M9 27H27"
          stroke="#333333"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display font-bold text-lg tracking-tight leading-none select-none">
        <span className="text-white">Velvet</span>
        <span className="text-[#FFD400]">Quant</span>
      </span>
    </Link>
  );
}
