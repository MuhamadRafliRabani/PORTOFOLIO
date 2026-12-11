"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrambleTextPlugin from "gsap/ScrambleTextPlugin";
import { ScrambleTextProps } from "../../libs/Index";

gsap.registerPlugin(ScrambleTextPlugin);

// Satu gaya scramble untuk seluruh web: huruf kapital + angka,
// berganti cepat lalu terbuka dari kiri ke kanan.
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export const ScrambleText = ({
  text,
  duration = 0.6,
  chars = CHARS,
  speed = 0.6,
  revealDelay = 0.15,
  className = "",
  onMouseEnter,
  ...props
}: ScrambleTextProps) => {
  const el = useRef<HTMLSpanElement>(null);

  const play = () => {
    if (!el.current) return;
    gsap.to(el.current, {
      scrambleText: { text, chars, speed, revealDelay, tweenLength: false },
      duration,
      ease: "none",
      overwrite: true,
    });
  };

  // main sekali saat teks berubah / pertama tampil
  useEffect(play, [text]);

  return (
    <span
      ref={el}
      {...props}
      onMouseEnter={(e) => {
        play();
        onMouseEnter?.(e);
      }}
      className={`inline-block ${className}`}
    >
      {text}
    </span>
  );
};
