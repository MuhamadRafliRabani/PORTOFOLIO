"use client";
import { RefObject, useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useHandleMood } from "./use-handle-mood";
import { useReveleAnimateCondion } from "./use-revele-animate-condion";

gsap.registerPlugin(SplitText);

/*
 * Alur pembuka web
 *
 * Pengunjung baru : jam pemilih tema muncul → klik SET MOOD → tirai terbuka → konten masuk
 * Refresh / balik : jam dilewati → tirai langsung terbuka → konten masuk
 *
 * Status "sudah pilih mood" dibaca langsung dari localStorage saat halaman dibuka,
 * supaya tidak ada kedipan (atom jotai baru terisi setelah render pertama).
 */

const EASE = "power3.inOut";

const isReturningVisitor = () =>
  localStorage.getItem("haveMood") === JSON.stringify("true");

export const useReveleAnimate = (
  circleRef: RefObject<SVGCircleElement | null>,
  knobRef: RefObject<SVGElement | null>,
) => {
  const { mood } = useHandleMood();
  const { setStatus } = useReveleAnimateCondion();
  const intro = useRef<gsap.core.Timeline | null>(null);
  const revealed = useRef(false);

  // Tirai terbuka dan konten halaman masuk. Hanya boleh jalan sekali.
  const reveal = (returning: boolean) => {
    if (revealed.current) return;
    revealed.current = true;
    intro.current?.kill();

    const split = SplitText.create(".introduce", {
      type: "lines",
      mask: "lines",
    });

    const tl = gsap.timeline({
      onComplete: () => {
        split.revert(); // kembalikan teks asli supaya tetap responsive saat resize
        setStatus(true);
      },
    });

    tl.set(".item", { opacity: 0 })
      // 1. isi jam memudar (langsung hilang kalau refresh)
      .to(".mood-panel", {
        autoAlpha: 0,
        scale: 0.97,
        duration: returning ? 0 : 0.5,
        ease: "power2.in",
      })
      // 2. tirai terbuka dari tengah
      .to(
        ".bar",
        {
          scaleY: 0,
          duration: returning ? 0.9 : 1.1,
          ease: EASE,
          stagger: { each: 0.05, from: "center" },
        },
        returning ? 0.1 : 0.35,
      )
      .set(".mood-selector", { display: "none" })
      // 3. konten naik & muncul, sedikit tumpang tindih dengan tirai
      .to(
        ".item",
        { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: 0.08 },
        "-=0.55",
      )
      .from(
        split.lines,
        { yPercent: 100, duration: 1, ease: "expo.out", stagger: 0.08 },
        "<0.15",
      );
  };

  // Saat halaman dibuka
  useEffect(() => {
    if (intro.current || revealed.current) return; // cegah jalan dua kali (StrictMode)

    if (isReturningVisitor()) {
      reveal(true);
      return;
    }

    const circle = circleRef.current;
    const knob = knobRef.current;
    if (!circle || !knob) return;

    // garis lingkaran jam digambar pelan-pelan
    const length = 2 * Math.PI * circle.r.baseVal.value;
    gsap.set(circle, { strokeDasharray: length, strokeDashoffset: length });

    // Urutan: lingkaran tergambar penuh → penanda jam → pilihan tema → tombol.
    // ">" = mulai setelah langkah sebelumnya selesai.
    intro.current = gsap
      .timeline({ delay: 0.2 })
      .to(".container-svg", { opacity: 1, duration: 0.4, ease: "sine.out" }, 0)
      .fromTo(".status", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
      .to(circle, { strokeDashoffset: 0, duration: 1.8, ease: EASE }, 0)
      .to(".status", { opacity: 0, duration: 0.4, ease: "power2.in" }, ">-0.4")
      .to(knob, { opacity: 1, duration: 0.6, ease: "power2.out" }, ">")
      .to(
        ".option-color",
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.6)",
          stagger: 0.1,
        },
        ">-0.2",
      )
      .to(
        ".cta",
        { scaleY: 1, duration: 0.6, ease: "power3.out", stagger: 0.12 },
        ">-0.3",
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Saat user menekan SET MOOD
  useEffect(() => {
    if (mood === "true") reveal(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mood]);
};
