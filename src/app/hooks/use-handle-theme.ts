import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useAtom } from "jotai";
import { mainTheme } from "./context";
import { themeOption } from "../libs/Index";

/*
 * Ganti tema dengan efek reveal: tampilan tema baru terbuka lewat lingkaran
 * yang membesar dari tombol yang diklik sampai menutupi seluruh layar.
 *
 * Memakai View Transitions API bawaan browser. Browser yang belum mendukung
 * (atau user yang mematikan animasi) tetap ganti tema, hanya tanpa efek.
 */

const DURATION = 1000;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

// titik awal lingkaran: posisi klik, atau tengah tombol kalau dipicu keyboard
const getOrigin = (e?: MouseEvent<HTMLElement>) => {
  if (!e) return { x: 0, y: window.innerHeight }; // default: kiri bawah
  if (e.clientX || e.clientY) return { x: e.clientX, y: e.clientY };
  const r = e.currentTarget.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

export const useHandleTheme = () => {
  const [theme, setTheme] = useAtom(mainTheme);

  const setHandleTheme = (next: themeOption, e?: MouseEvent<HTMLElement>) => {
    if (next === theme) return;

    const apply = () => {
      // flushSync: DOM harus sudah berubah sebelum browser memotret tampilan baru
      flushSync(() => setTheme(next));
      document.documentElement.setAttribute("data-theme", next);
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!document.startViewTransition || reduceMotion) {
      apply();
      return;
    }

    const { x, y } = getOrigin(e);
    // jari-jari = jarak ke sudut layar terjauh, supaya lingkaran menutupi semuanya
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: DURATION,
          easing: EASE,
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  return { theme, setHandleTheme };
};
