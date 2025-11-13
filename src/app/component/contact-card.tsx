import React from "react";
import CardLayout from "./card-layout";
import { Instagram, Linkedin, Mail, ShoppingBag, Youtube } from "lucide-react";
import { ScrambleText } from "./ui/scrumble-text";
import Link from "next/link";
import { handelCopyEmail } from "../libs/copy-email";

const ContactCard = () => {
  return (
    <CardLayout
      id="contact-card"
      className="GT-america border-primary card-info translate-y-100 max-w-70 sm:max-w-90 relative inline-block h-fit space-y-2 rounded-lg border p-4 uppercase tracking-wider opacity-0 shadow-sm"
    >
      <p className="sm:text-md block text-sm">CONTACT</p>
      <form action="">
        <Link
          href="https://mail.google.com/mail/u/0/#inbox?compose=new"
          className="mb-2.5 flex items-center gap-2 border-b border-[#dbdbdb] pb-2 text-xs"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handelCopyEmail}
        >
          <Mail className="size-3 sm:size-5 xl:size-4" />
          <ScrambleText
            text="MUHAMADRAFLIRABANI@GMAIL.COM"
            className="text-xs tracking-wider sm:text-base xl:text-sm"
            speed={0.9}
          />
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="border-second flex grow basis-1/3 items-center space-x-2 rounded-md border p-3">
            <Linkedin className="size-3 sm:size-5 xl:size-4" />
            <ScrambleText
              text="LINKEDIN"
              className="mx-auto text-xs sm:text-base xl:text-sm"
              speed={0.9}
            />
          </div>
          <div className="border-second flex grow basis-1/3 items-center space-x-2 rounded-md border p-3 text-xs">
            <Instagram className="size-3 sm:size-5 xl:size-4" />
            <ScrambleText
              text="INSTAGRAM"
              className="mx-auto text-xs sm:text-base xl:text-sm"
              speed={0.9}
            />
          </div>
          <div className="border-second flex basis-full items-center justify-between space-x-2 rounded-md border p-3 text-xs">
            <Youtube className="size-4 sm:size-6 xl:size-5" />

            <ScrambleText
              text="YOUTUBE"
              className="mx-auto text-xs sm:text-base xl:text-sm"
              speed={0.9}
            />
          </div>
        </div>
      </form>
    </CardLayout>
  );
};

export default ContactCard;
