// components/RecentWork.tsx
"use client";
import { useSetAtom } from "jotai";
import Image from "next/image";
import { tooltipsText, tooltipsVisisble } from "../hooks/context";
import { useHandleScrollToBottom } from "../hooks/useScrollByClick";
import { ScrambleText } from "./ui/scrumble-text";

const RecentWork = () => {
  const setContent = useSetAtom(tooltipsText);
  const setVisible = useSetAtom(tooltipsVisisble);

  const showTooltip = (text: string) => {
    setContent(text);
    setVisible(true);
  };

  const hideTooltip = () => setVisible(false);

  return (
    <div
      onClick={() => useHandleScrollToBottom()}
      style={{ transform: `translateY(300px)` }}
      className="item w-30 sm:w-55 ms-2 flex h-20 cursor-pointer flex-col space-y-2 text-sm sm:h-40"
    >
      <ScrambleText
        text="RECENT WORK"
        speed={0.9}
        onMouseEnter={() => showTooltip("Scroll to see more")}
        onMouseLeave={hideTooltip}
        className="block -translate-y-7 font-medium tracking-widest sm:text-lg"
      />
      <Image
        src="/image/work.png"
        fill
        alt="project"
        className="h-full w-full rounded-md border border-white object-cover object-left"
        onMouseEnter={() => showTooltip("Preview Project")}
        onMouseLeave={hideTooltip}
      />
    </div>
  );
};

export default RecentWork;
