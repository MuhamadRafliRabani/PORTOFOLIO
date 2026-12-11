"use client";
import { useSetAtom } from "jotai";
import Image from "next/image";
import { tooltipsText, tooltipsVisisble } from "../hooks/context";
import { useOpenPorto } from "../hooks/use-revele-animate-condion";
import { ScrambleText } from "./ui/scrumble-text";

const RecentWork = () => {
  const setContent = useSetAtom(tooltipsText);
  const setVisible = useSetAtom(tooltipsVisisble);

  const showTooltip = (text: string) => {
    setContent(text);
    setVisible(true);
  };
  const hideTooltip = () => setVisible(false);
  const { setOpen: setOpenPorto } = useOpenPorto();

  return (
    <div
      onClick={() => setOpenPorto(true)}
      style={{ transform: `translateY(300px)` }}
      // lebar diatur supaya tingginya sama dengan navigasi lingkaran di kanan
      className="item flex w-32 cursor-pointer flex-col gap-1.5 md:w-40 md:gap-2 lg:w-44"
    >
      <ScrambleText
        text="RECENT WORK"
        onMouseEnter={() => showTooltip("Scroll to see more")}
        onMouseLeave={hideTooltip}
        className="text-label tracking-widest"
      />

      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md border border-white">
        <Image
          src="/image/work.png"
          fill
          sizes="(min-width: 1024px) 11rem, (min-width: 768px) 10rem, 8rem"
          alt="project"
          className="object-cover object-left"
          onMouseEnter={() => showTooltip("Preview Project")}
          onMouseLeave={hideTooltip}
        />
      </div>
    </div>
  );
};

export default RecentWork;
