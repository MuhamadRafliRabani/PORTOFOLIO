import Image from "next/image";
import CardLayout from "./card-layout";

const AboutCard = () => {
  return (
    <CardLayout
      id="about-card"
      className="GT-america border-primary card-info translate-y-100 sm:max-w-75 xl:max-w-65 relative ms-auto inline-block h-full max-w-60 space-y-2 rounded-lg border p-4 uppercase tracking-wider opacity-0 shadow-sm sm:h-full"
    >
      <Image
        src="/image/profil.jpg"
        className="sm:size-19 xl:size-18 absolute -left-5 -top-5 z-40 size-16 rounded-full border border-white object-cover object-top"
        width={64}
        height={64}
        alt="PROFIL IMAGE"
      />

      <p className="text-primary pt-10 text-xs sm:pt-14 sm:text-lg xl:text-sm">
        MUHAMAD RAFLI RABANI
      </p>
      <div className="text-xxs space-y-1.5 font-medium sm:text-sm xl:text-xs">
        <p>Combining design expertise with Webflow development.</p>
        <p>
          Specialized in crafting experience-driven websites that stand out
          through bold design, seamless motion, and innovative functionality.
        </p>
        <p>
          Currently working as a freelancer on occasion and in-house at studio
          UNCOMMON [Enschede, NL].
        </p>
      </div>
    </CardLayout>
  );
};

export default AboutCard;
