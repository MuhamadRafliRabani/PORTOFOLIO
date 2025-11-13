import React from "react";
import CardLayout from "./card-layout";
import ContactMe from "./ui/contact-me";
import { Instagram, Linkedin, ShoppingBag, Youtube } from "lucide-react";
import { ScrambleText } from "./ui/scrumble-text";

const ContactCard = () => {
  return (
    <CardLayout
      id="contact-card"
      className="GT-america border-primary card-info translate-y-100 max-w-70 relative inline-block h-fit space-y-2 rounded-lg border p-4 uppercase tracking-wider opacity-0 shadow-sm"
    >
      <p className="block text-sm">CONTACT</p>
      <form action="">
        <ContactMe />

        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="border-second flex grow basis-1/3 items-center space-x-2 rounded-md border p-3">
            <Linkedin className="size-3" />
            <ScrambleText
              text="LINKEDIN"
              className="mx-auto text-xs md:text-base"
              speed={0.9}
            />
          </div>
          <div className="border-second flex grow basis-1/3 items-center space-x-2 rounded-md border p-3 text-xs">
            <Instagram className="size-3" />
            <ScrambleText
              text="INSTAGRAM"
              className="mx-auto text-xs md:text-base"
              speed={0.9}
            />
          </div>
          <div className="border-second flex basis-full items-center space-x-2 rounded-md border p-3 text-xs">
            <Youtube className="size-4" />

            <ScrambleText
              text="YOUTUBE"
              className="mx-auto text-xs md:text-base"
              speed={0.9}
            />
          </div>
        </div>
      </form>
    </CardLayout>
  );
};

export default ContactCard;
