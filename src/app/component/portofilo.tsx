"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { EmblaCarouselType } from "embla-carousel";
import { portpfolio } from "../data/portofolio";
import { useHandleScrollToTop } from "../hooks/useScrollByClick";
import { useOpenPorto } from "../hooks/use-revele-animate-condion";
import CardContent from "./portofolio/card-content";
import { ScrambleText } from "./ui/scrumble-text";

type PortofiloCardProps = {
  projectRef: React.RefObject<HTMLDivElement | null>;
};

const Portofilo = ({ projectRef }: PortofiloCardProps) => {
  const [closeVisible, setCloseVisible] = useState(false);
  const [currentPorto, setCurrentPorto] = useState<number>(0);
  const { open, isOpen } = useOpenPorto();

  // === EMBLA SETUP ===
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });

  // === HANDLERS ===
  const handlePrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const handleNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const handleClose = () => {
    if (window.innerWidth <= 768) {
      isOpen(false);
    } else {
      useHandleScrollToTop();
    }
  };

  // === EFFECTS ===
  useEffect(() => {
    if (emblaApi) setCloseVisible(true);
  }, [emblaApi]);

  // set name porto
  const logSlidesInView = useCallback((emblaApi: EmblaCarouselType) => {
    setCurrentPorto(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (emblaApi) emblaApi.on("slidesInView", logSlidesInView);
  }, [emblaApi, logSlidesInView]);

  return (
    <div
      ref={projectRef}
      style={{ transform: "translateX(1500px)", opacity: 0 }}
      className="z-90 GT-america absolute inset-2 flex h-full w-full flex-col justify-center bg-[var(--bg-background)] px-4"
    >
      {/* Embla viewport */}
      <div className="space-y-2">
        <h1 className="text-sm font-medium uppercase">
          WEB: {portpfolio[currentPorto].project_web?.toLowerCase()}
          {/* <ScrambleText
            text={`$`}
            className="font-medium tracking-widest"
            speed={20}
            chars="ABSCASDA"
            revealDelay={0.4}
          /> */}
        </h1>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {portpfolio.map((data, index) => {
              // setCurrentPorto(index);
              return (
                <div
                  key={index}
                  className="flex-[0_0_100%] overflow-hidden rounded-md bg-[var(--bg-primary)] text-white"
                >
                  <div className="h-60 w-full">
                    <CardContent data={data} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="z-99 absolute inset-x-0 bottom-5 flex w-full items-center justify-between px-6 text-white">
        <div className="space-x-4">
          <button
            onClick={handlePrev}
            className="rounded-lg border border-white transition hover:bg-white/10"
          >
            <ChevronLeft className="size-10 p-2" />
          </button>
          <button
            onClick={handleNext}
            className="rounded-lg border border-white transition hover:bg-white/10"
          >
            <ChevronRight className="size-10 p-2" />
          </button>
        </div>

        <button
          onClick={handleClose}
          style={
            closeVisible
              ? { opacity: 1 }
              : { opacity: 0, pointerEvents: "none" }
          }
          className="border-primary z-100 grid size-16 cursor-pointer place-content-center rounded-full border stroke-1 p-4 transition-opacity"
        >
          <X />
        </button>
      </div>
    </div>
  );
};

export default Portofilo;
