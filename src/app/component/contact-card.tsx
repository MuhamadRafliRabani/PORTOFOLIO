import Link from "next/link";
import { Instagram, Linkedin, Mail, Youtube } from "lucide-react";
import CardLayout from "./card-layout";
import { ScrambleText } from "./ui/scrumble-text";
import { handelCopyEmail } from "../libs/copy-email";

const socials = [
  { name: "LINKEDIN", Icon: Linkedin, wide: false },
  { name: "INSTAGRAM", Icon: Instagram, wide: false },
  { name: "YOUTUBE", Icon: Youtube, wide: true },
];

const ContactCard = () => {
  return (
    <CardLayout id="contact-card" className="text-label">
      <p className="mb-3">CONTACT</p>

      <Link
        href="https://mail.google.com/mail/u/0/#inbox?compose=new"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handelCopyEmail}
        className="mb-3 flex items-center gap-2 border-b border-current pb-2"
      >
        <Mail className="size-4 shrink-0" />
        <ScrambleText
          text="MUHAMADRAFLIRABANI@GMAIL.COM"
          className="truncate"
        />
      </Link>

      <div className="grid grid-cols-2 gap-2">
        {socials.map(({ name, Icon, wide }) => (
          <div
            key={name}
            className={`flex items-center gap-2 rounded-md border p-2.5 md:p-3 ${wide ? "col-span-2" : ""}`}
          >
            <Icon className="size-4 shrink-0" />
            <ScrambleText text={name} className="mx-auto" />
          </div>
        ))}
      </div>
    </CardLayout>
  );
};

export default ContactCard;
