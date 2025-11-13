"use client";
import CircleNav from "./component/circle-nav";
import LinkCardWork from "./component/link-card-work";
import OptionColor from "./component/ui/option-color";
import { useRef } from "react";
import { useHomeAnimations } from "./hooks/use-home-animate";
import MoodSelector from "./component/ui/loader";
import Portofilo from "./component/portofilo";
import AnimateInformationCard from "./component/ui/animated-information-card";

function Home() {
  const appRef = useRef<HTMLDivElement>(null);
  const projectRef = useRef<HTMLDivElement>(null);

  useHomeAnimations(appRef, projectRef);

  return (
    <section ref={appRef} className="h-screen w-screen overflow-hidden">
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="opacity-0"></div>
        {/* transalte 40 to 20  */}
        <div className="translate-y-40 px-4">
          <div className="introduce overflWow-hidden max-w-45 block text-wrap uppercase tracking-wider">
            <p>
              Hey there! Ready to craft an amazing digital experience with me?
              ✨
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-between">
          <LinkCardWork />

          <CircleNav />

          <AnimateInformationCard />
        </div>
      </div>
      <Portofilo projectRef={projectRef} />
      <OptionColor />

      <MoodSelector />
    </section>
  );
}

export default Home;
