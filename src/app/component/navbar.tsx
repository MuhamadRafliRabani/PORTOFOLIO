import { AlignStartHorizontal } from "lucide-react";
import { ScrambleText } from "./ui/scrumble-text";

const Navbar = () => {
  return (
    <div
      style={{ transform: `translateY(-200px)` }}
      className="navbar item sm:h-30 z-99 fixed inset-x-0 top-0 flex h-20 items-center justify-between px-6 sm:px-10"
    >
      <div className="flex w-full justify-between gap-2 text-sm">
        <div className="flex items-center gap-8">
          <AlignStartHorizontal className="size-6 -rotate-90 sm:size-8" />
          <ScrambleText
            text="RAFLI RABANI [NR]"
            className="sm:text-md whitespace-nowrap font-medium tracking-widest"
            duration={0.2}
            chars="___----___"
            speed={25}
            revealDelay={0.1}
          />
        </div>
        {/* <ScrambleText
          text="JAVASCRIPT | PHP DEVELOPER"
          className="-me-24 hidden overflow-hidden font-extralight tracking-widest sm:inline-block"
          chars="!•≡-._=+<>abcdefghijklmnopqr123456"
          speed={25}
          revealDelay={0.1}
        /> */}
        <div className="flex items-center gap-2">
          <span className="inline-block size-1.5 rounded-full bg-red-500 sm:size-2"></span>
          <ScrambleText
            text="AVAILABLE FOR WORK"
            className="sm:text-md font-medium tracking-widest"
            speed={25}
            chars="ABSCASDA"
            revealDelay={0.2}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
