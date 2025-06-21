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
      className="item ms-2 cursor-pointer space-y-2 md:ms-0"
    >
      <ScrambleText
        text="RECENT WORK"
        speed={0.9}
        onMouseEnter={() => showTooltip("Scroll to see more")}
        onMouseLeave={hideTooltip}
        className="md:h-50 w-30 block h-20 -translate-y-8 text-xs font-extralight tracking-widest md:w-60 md:text-sm"
      />
      <Image
        src="/image/work.png"
        fill
        alt="project"
        className="rounded-md border border-white object-cover object-left"
        onMouseEnter={() => showTooltip("Preview Project")}
        onMouseLeave={hideTooltip}
      />
    </div>
  );
};

export default RecentWork;
