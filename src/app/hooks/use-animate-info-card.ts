"use client";
import { useAtom } from "jotai";
import { useGSAP, gsap } from "../libs/gsap-configure";
import { openCard } from "./context";

const CARDS = ["about-card", "contact-card"];

// Kartu yang dipilih naik & muncul, kartu lain turun & hilang.
// Posisi kartu diatur oleh CSS, jadi tidak perlu angka khusus per ukuran layar.
export const useAnimateCard = (container: React.RefObject<null>) => {
  const [isOpen] = useAtom(openCard);

  useGSAP(
    () => {
      CARDS.forEach((name) => {
        const show = isOpen.open && isOpen.name === name;

        gsap.to(`#${name}`, {
          autoAlpha: show ? 1 : 0,
          y: show ? 0 : 40,
          duration: 0.6,
          delay: show ? 0.2 : 0,
          ease: "power4.inOut",
          overwrite: true,
        });
      });
    },
    { scope: container, dependencies: [isOpen.open, isOpen.name] },
  );
};
