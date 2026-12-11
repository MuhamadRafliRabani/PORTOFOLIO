"use client";
import { useEffect } from "react";
import { gsap } from "@/app/libs/gsap-configure";
import { useOpenPorto } from "./use-revele-animate-condion";

/*
 * Animasi buka / tutup panel Work.
 * Panel hanya dibuka lewat klik (WORK / Recent Work), bukan lewat scroll:
 * 1. panel "terbuka" dari bawah ke atas (clip-path), globe meredup
 * 2. judul, baris proyek, dan footer muncul berurutan
 * Tutup = kebalikannya.
 */
export const useHomeAnimations = (
  projectRef: React.RefObject<HTMLElement | null>,
) => {
  const { open, setOpen } = useOpenPorto();

  useEffect(() => {
    const panel = projectRef.current;
    if (!panel) return;

    // panel sudah tersembunyi (mis. saat halaman baru dimuat): tidak perlu animasi tutup
    if (!open && panel.style.visibility === "hidden") return;

    const items = panel.querySelectorAll("header, li, footer");
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });

    if (open) {
      tl.set(panel, { autoAlpha: 1 })
        .fromTo(
          panel,
          { clipPath: "inset(100% 0% 0% 0% round 12px)" },
          { clipPath: "inset(0% 0% 0% 0% round 12px)", duration: 0.9 },
        )
        .to(".globe", { opacity: 0.2, duration: 0.9 }, 0)
        .fromTo(
          items,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.06,
            ease: "power3.out",
          },
          "-=0.4",
        );
    } else {
      tl.to(panel, {
        clipPath: "inset(0% 0% 100% 0% round 12px)",
        duration: 0.7,
      })
        .to(".globe", { opacity: 1, duration: 0.7 }, 0)
        .set(panel, { autoAlpha: 0 });
    }

    return () => {
      tl.kill();
    };
  }, [open, projectRef]);

  // tombol Esc menutup panel
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);
};
