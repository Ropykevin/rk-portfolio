"use client";

import { useMousePosition } from "@/hooks/use-portfolio";

export function CursorGlow() {
  const { x, y } = useMousePosition();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 hidden lg:block"
      aria-hidden="true"
    >
      <div
        className="absolute h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[100px] transition-transform duration-100 ease-out"
        style={{
          left: x,
          top: y,
          background: "radial-gradient(circle, rgba(59,130,246,0.4) 0%, rgba(139,92,246,0.2) 50%, transparent 70%)",
        }}
      />
    </div>
  );
}
