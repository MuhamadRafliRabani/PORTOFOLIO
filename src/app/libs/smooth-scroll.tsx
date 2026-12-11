"use client";
import { ReactLenis } from "lenis/react";
import { ReactNode } from "react";

// Smooth scroll ringan: terasa seperti scroll biasa, hanya sedikit lebih halus.
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.12, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
