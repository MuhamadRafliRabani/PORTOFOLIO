"use client";
import { useRef } from "react";
import AboutCard from "../about-card";
import ContactCard from "../contact-card";
import { useAnimateCard } from "@/app/hooks/use-animate-info-card";

// Tempat kartu About & Contact: menempel tepat di atas navigasi lingkaran (kanan bawah).
// z-60: di atas tab pilih tema (z-50) yang menempel di kiri layar, di bawah panel Work (z-90).
const AnimateInformationCard = () => {
  const container = useRef(null);
  useAnimateCard(container);

  return (
    <div
      ref={container}
      className="absolute right-0 bottom-full z-60 mb-4 w-[min(22rem,calc(100vw-3rem))]"
    >
      <AboutCard />
      <ContactCard />
    </div>
  );
};

export default AnimateInformationCard;
