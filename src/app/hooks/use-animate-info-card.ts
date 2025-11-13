"use client";
import { useRef } from "react";
import { useGSAP, gsap } from "../libs/gsap-configure";
import { useAtom } from "jotai";
import { openCard } from "./context";

export const useAnimateCard = (container: React.RefObject<null>) => {
  const [isOpen] = useAtom(openCard);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      if (!isOpen?.name) return;

      const aboutCard = "#about-card";
      const contactCard = "#contact-card";
      const mm = gsap.matchMedia();

      if (!tl.current) tl.current = gsap.timeline();
      tl.current.clear();

      mm.add(
        {
          mobile: "(max-width: 639px)",
          tablet: "(min-width: 640px) and (max-width: 1023px)",
          desktop: "(min-width: 1024px)",
        },
        (context) => {
          const { conditions } = context;

          if (isOpen.open) {
            if (isOpen.name === "about-card") {
              tl.current!.to(contactCard, {
                yPercent: 100,
                display: "block",
                duration: 0.6,
                ease: "power4.inOut",
              });

              tl.current!.to(
                aboutCard,
                {
                  yPercent: conditions?.mobile
                    ? -130
                    : conditions?.tablet
                      ? -90
                      : -90,
                  opacity: 1,
                  display: "block",
                  duration: 0.6,
                  ease: "power4.inOut",
                },
                "-=0.3",
              );
            }

            if (isOpen.name === "contact-card") {
              tl.current!.to(aboutCard, {
                yPercent: 100,
                display: "block",
                opacity: 0,
                duration: 0.6,
                ease: "power4.inOut",
              });

              tl.current!.to(
                contactCard,
                {
                  yPercent: conditions?.mobile
                    ? -310
                    : conditions?.tablet
                      ? -270
                      : -250,
                  display: "block",
                  opacity: 1,
                  duration: 0.6,
                  ease: "power4.inOut",
                },
                "-=0.2",
              );
            }
          } else {
            tl.current!.to([aboutCard, contactCard], {
              yPercent: 100,
              display: "none",
              opacity: 0,
              duration: 0.8,
              ease: "power4.inOut",
            });
          }

          return () => mm.revert();
        },
      );
    },
    { scope: container, dependencies: [isOpen.open, isOpen.name] },
  );
};
