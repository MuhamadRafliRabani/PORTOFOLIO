import { AlignStartHorizontal } from "lucide-react";
import { ScrambleText } from "./ui/scrumble-text";

const Navbar = () => {
  return (
    <header
      style={{ transform: `translateY(-200px)` }}
      className="navbar item text-label z-99 fixed inset-x-0 top-0 flex items-center justify-between px-6 py-6 font-medium tracking-widest md:px-10 md:py-8"
    >
      <div className="flex items-center gap-4 md:gap-8">
        <AlignStartHorizontal className="size-6 -rotate-90 md:size-7" />
        <ScrambleText text="RAFLI RABANI [NR]" className="whitespace-nowrap" />
      </div>

      <div className="flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-green-500 md:size-2" />
        <ScrambleText text="CURRENTLY EMPLOYED" className="whitespace-nowrap" />
      </div>
    </header>
  );
};

export default Navbar;
