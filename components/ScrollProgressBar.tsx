"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    function update() {
      rafRef.current = null;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100))
          : 0;
      bar!.style.width = `${progress}%`;
    }

    function onScroll() {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 z-[9999] h-0.5 bg-[#FFD400] pointer-events-none transition-[width] duration-75"
      style={{ width: "0%" }}
      aria-hidden="true"
    />
  );
}
