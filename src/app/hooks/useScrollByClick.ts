import { useLenis } from "lenis/react";

/*
 * Scroll halus ke sebuah elemen ("#work") atau posisi (0 = paling atas).
 * Memakai Lenis supaya tidak bentrok dengan smooth scroll yang sudah jalan.
 */
export const useScrollTo = () => {
  const lenis = useLenis();

  return (target: string | number) => {
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.2 });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  };
};
