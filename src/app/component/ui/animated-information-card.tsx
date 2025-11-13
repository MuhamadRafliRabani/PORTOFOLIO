"use client";
import { useRef } from "react";
import AboutCard from "../about-card";
import ContactCard from "../contact-card";
import { useAnimateCard } from "@/app/hooks/use-animate-info-card";

const AnimateInformationCard = () => {
  const container = useRef(null);
  useAnimateCard(container);

  return (
    <div
      ref={container}
      className="absolute -top-[300%] right-0 z-10 h-80 w-auto"
    >
      <AboutCard />
      <ContactCard />
    </div>
  );
};

export default AnimateInformationCard;
