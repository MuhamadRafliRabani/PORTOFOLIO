"use client";

import { useHandleTheme } from "@/app/hooks/use-handle-theme";
import { themeOptionsButton } from "@/app/data/theme";

// Tab pilih tema yang menempel di tepi kiri bingkai (bingkai ada di inset-3 = 12px).
// Sudut cekung atas & bawah dibuat di globals.css (.theme-tab).
const OptionColor = () => {
  const { setHandleTheme, theme } = useHandleTheme();

  return (
    <div
      id="option-color"
      className="theme-tab fixed top-1/2 left-3 z-50 flex -translate-y-1/2 flex-col items-center gap-2.5 rounded-r-md bg-(--bg-primary) px-1.5 py-3"
    >
      {themeOptionsButton.map(({ id, color }) => (
        <button
          key={id}
          aria-label={`Tema ${id}`}
          onClick={(e) => setHandleTheme(id, e)}
          style={{ backgroundColor: color }}
          className={`size-2.5 cursor-pointer rounded-full transition-[outline-color] ${
            theme === id
              ? "outline outline-offset-2 outline-white"
              : "outline outline-offset-2 outline-transparent hover:outline-white/40"
          }`}
        />
      ))}
    </div>
  );
};

export default OptionColor;
