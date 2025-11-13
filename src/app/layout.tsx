"use client";

import "./globals.css";
import Navbar from "./component/navbar";
import { useAtom } from "jotai";
import { mainTheme } from "./hooks/context";
import SmoothScroll from "./libs/smooth-scroll";
import Background from "./component/ui/background";
import Globe from "./component/ui/globe";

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
        className="bg-background GT-america-thin text-text selection:bg-background selection:text-gray-950"
      >
        <SmoothScroll>
          <Navbar />
          {children}
          <div className="-z-9 absolute -bottom-0 left-1 right-0 top-0 h-full w-full bg-transparent">
            <Globe />
          </div>
          <Background />
        </SmoothScroll>
        {/* <FloatingTooltip /> */}
      </body>
    </html>
  );
}
