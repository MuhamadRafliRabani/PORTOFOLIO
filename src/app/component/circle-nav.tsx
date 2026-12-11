"use client";

import { useRef } from "react";
import { ScrambleText } from "./ui/scrumble-text";
import useHandleOpen from "../hooks/use-handle-open";
import { useOpenPorto } from "../hooks/use-revele-animate-condion";

/*
 * Navigasi lingkaran, disusun sebagai grid 3x3:
 *
 *            INDEX
 *   WORK    (  •  )   ABOUT
 *           CONTACT
 *
 * Karena label ikut dihitung dalam lebar grid, tepi kanan ABOUT
 * sejajar dengan tepi layar, sama seperti Recent Work di kiri.
 */
const CircleNav = () => {
  const { handleOpen, isOpen } = useHandleOpen();
  const { setOpen: setOpenPorto } = useOpenPorto();
  const dotRef = useRef<HTMLSpanElement>(null);

  const rotateTo = (deg: number) => {
    if (!dotRef.current) return;
    dotRef.current.style.transition = "transform 0.5s ease-in-out";
    dotRef.current.style.transform = `rotate(${deg}deg)`;
  };

  const navItems = [
    {
      text: "INDEX",
      cell: "col-start-2 row-start-1",
      angle: 360,
      action: () => window.location.reload(),
    },
    {
      text: "WORK",
      cell: "col-start-1 row-start-2 justify-self-end",
      angle: 270,
      action: () => {
        setOpenPorto(true);
        if (isOpen.open) handleOpen(isOpen.name); // tutup kartu yang terbuka
      },
    },
    {
      text: "ABOUT",
      cell: "col-start-3 row-start-2 justify-self-start",
      angle: 90,
      action: () => handleOpen("about-card"),
    },
    {
      text: "CONTACT",
      cell: "col-start-2 row-start-3",
      angle: 180,
      action: () => handleOpen("contact-card"),
    },
  ];

  return (
    <div
      style={{ transform: `translateY(300px)` }}
      className="item relative z-20 grid grid-cols-[auto_auto_auto] grid-rows-[auto_auto_auto] place-items-center gap-1.5 md:gap-2"
    >
      {/* lingkaran + titik penunjuk */}
      <span
        id="circle-nav"
        className="border-primary size-18 md:size-22 relative col-start-2 row-start-2 rounded-full border lg:size-24"
      >
        <span ref={dotRef} className="absolute inset-1">
          <span className="bg-primary absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full" />
        </span>
      </span>

      {navItems.map(({ text, cell, angle, action }) => (
        <ScrambleText
          key={text}
          text={text}
          onClick={() => {
            rotateTo(angle);
            action();
          }}
          className={`${cell} text-label cursor-pointer tracking-widest`}
        />
      ))}
    </div>
  );
};

export default CircleNav;
