"use client";

import "./globals.css";
import Navbar from "./component/navbar";
import { useAtom } from "jotai";
import { mainTheme } from "./hooks/context";
import SmoothScroll from "./libs/smooth-scroll";
import Background from "./component/ui/background";
import Globe from "./component/ui/globe";
import FloatingTooltip from "./component/ui/tooltips";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [theme] = useAtom(mainTheme);

  return (
    <html lang="en" className="scroll-smooth">
      <body
        data-theme={theme}
        className="bg-background GT-america-thin text-text selection:bg-(--selection-bg) selection:text-(--selection-text)"
      >
        <SmoothScroll>
          <Navbar />
          {children}
          <div className="pointer-events-none fixed inset-0 -z-10 h-full w-full bg-transparent">
            <Globe />
          </div>
          <Background />
        </SmoothScroll>
        {/* <FloatingTooltip /> */}
      </body>
    </html>
  );
}
