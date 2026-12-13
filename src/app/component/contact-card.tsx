import Link from "next/link";
import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import CardLayout from "./card-layout";
import { ScrambleText } from "./ui/scrumble-text";
import { handelCopyEmail } from "../libs/copy-email";

const socials = [
  {
    name: "LINKEDIN",
    Icon: Linkedin,
    href: "https://www.linkedin.com/in/muhamad-rafli-rabani-a67205371/",
    wide: false,
  },
  {
    name: "INSTAGRAM",
    Icon: Instagram,
    href: "https://www.instagram.com/rabaniiifnc/",
    wide: false,
  },
  {
    name: "GITHUB",
    Icon: Github,
    href: "https://github.com/MuhamadRafliRabani",
    wide: true,
  },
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
        {socials.map(({ name, Icon, href, wide }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 rounded-md border p-2.5 transition-opacity hover:opacity-70 md:p-3 ${wide ? "col-span-2" : ""}`}
          >
            <Icon className="size-4 shrink-0" />
            <ScrambleText text={name} className="mx-auto" />
          </a>
        ))}
      </div>
    </CardLayout>
  );
};

export default ContactCard;
