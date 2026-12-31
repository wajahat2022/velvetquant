import Link from "next/link";

export default function Logo({ size = 32 }: { size?: number }) {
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
        <rect width="36" height="36" rx="9" fill="#0B1426" />
        <path
          d="M9 24L14.5 16.5L19.5 20.5L27 11"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27" cy="11" r="2.5" fill="#10B981" />
        <path
          d="M9 27H27"
          stroke="#334155"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display font-bold text-xl tracking-tight leading-none select-none">
        <span className="text-[#0B1426]">Velvet</span>
        <span className="text-[#059669]">Quant</span>
      </span>
    </Link>
  );
}
