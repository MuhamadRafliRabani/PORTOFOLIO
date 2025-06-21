"use client";
import { useRef } from "react";
import AboutCard from "../about-card";
import ContactCard from "../contact-card";
import { useAnimateCard } from "@/app/hooks/use-animate-info-card";

const AnimateInformationCard = () => {
  const container = useRef(null);
  useAnimateCard(container);

  return (
    <div ref={container} className="absolute z-40 h-fit w-fit">
      <AboutCard />
      <ContactCard />
    </div>
  );
};

export default AnimateInformationCard;
