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

/*
 * Titik awal lingkaran: tengah titik/bulatan tombol yang diklik
 * (elemen [data-theme-origin], atau tombolnya sendiri).
 * Sengaja tidak memakai posisi jari, karena di HP sentuhan jari tidak presisi.
 */
const getOrigin = (e?: MouseEvent<HTMLElement>) => {
  if (!e) return { x: 0, y: window.innerHeight }; // default: kiri bawah
  const target =
    e.currentTarget.querySelector<HTMLElement>("[data-theme-origin]") ??
    e.currentTarget;
  const r = target.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

const isIOS = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

/*
 * Di Chrome Android, lapisan view transition juga menutupi area di bawah
 * address bar (yang ada di atas layar), jadi koordinatnya bergeser sebesar
 * tinggi address bar. Selisih itu = tinggi layar penuh (100lvh) - innerHeight.
 * Di desktop selisihnya 0. Di iOS address bar ada di bawah, jadi tidak bergeser.
 */
const getSnapshotOffsetY = () => {
  if (isIOS()) return 0;
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none";
  document.body.appendChild(probe);
  const lvh = probe.getBoundingClientRect().height;
  probe.remove();
  return Math.max(0, Math.round(lvh - window.innerHeight));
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

    // ukur sebelum transisi dimulai, saat tata letak masih normal
    const origin = getOrigin(e);
    const offsetY = getSnapshotOffsetY();
    const x = origin.x;
    const y = origin.y + offsetY;
    const height = window.innerHeight + offsetY;
    // jari-jari = jarak ke sudut layar terjauh, supaya lingkaran menutupi semuanya
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, height - y),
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
