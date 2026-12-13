import Image from "next/image";
import CardLayout from "./card-layout";

const AboutCard = () => {
  return (
    <CardLayout id="about-card">
      <Image
        src="/image/profil-rabani.jpg"
        className="md:size-18 absolute -left-4 -top-6 size-16 rounded-full border border-white object-cover object-top"
        width={72}
        height={72}
        alt="Foto profil"
      />

      <p className="text-label pt-10 font-medium md:pt-12">
        MUHAMAD RAFLI RABANI
      </p>

      <div className="text-caption mt-3 space-y-2 leading-relaxed">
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
