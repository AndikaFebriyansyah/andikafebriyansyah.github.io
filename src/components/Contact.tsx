import type { ReactNode } from "react";
import { contactItems } from "../data/contact";
import type { ContactId, ContactItem } from "../types";
import {
  ArrowUpRightIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  WhatsappIcon,
} from "./icons";
import { GroupHeading, Reveal, Section } from "./ui";

const icons: Record<ContactId, ReactNode> = {
  email: <MailIcon />,
  linkedin: <LinkedinIcon />,
  github: <GithubIcon />,
  instagram: <InstagramIcon />,
  whatsapp: <WhatsappIcon />,
};

/** Tiga titik biru yang naik turun bergantian di bawah judul */
function BouncingDots() {
  return (
    <div className="mt-10 mb-10 flex justify-center gap-4 md:mb-10" aria-hidden="true">
      {[0, 0.15, 0.3].map((delay) => (
        <span
          key={delay}
          className="size-2.5 animate-float rounded-full bg-link"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}

function ContactCard({ item }: { item: ContactItem }) {
  // mailto: dibuka di aplikasi email, sisanya di tab baru
  const external = !item.href.startsWith("mailto:");

  return (
    <a
      href={item.href}
      className="group flex items-start gap-4"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="grid size-14 flex-none place-items-center rounded-xl border border-line bg-surface text-white transition-colors duration-200 group-hover:border-accent group-hover:text-accent group-focus-visible:border-accent group-focus-visible:text-accent">
        {icons[item.id]}
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 text-lg font-semibold text-link">
          {item.label}
          {/* Panah ↗ berputar menjadi → saat kartu disorot */}
          <ArrowUpRightIcon className="block size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:rotate-45 group-focus-visible:translate-x-0.5 group-focus-visible:rotate-45" />
        </span>
        <span className="mt-1 block text-sm font-medium wrap-break-word text-white">
          {item.handle}
        </span>
        <span className="mt-1 block text-sm leading-snug text-white/70">{item.description}</span>
      </span>
    </a>
  );
}

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <GroupHeading variant="callout">Stay In Touch</GroupHeading>
      <BouncingDots />

      {/* Tiga kartu per baris di layar lebar, dua di layar sedang, satu di HP. Baris yang tidak penuh di tengah. */}
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-8 md:gap-y-10">
        {contactItems.map((item) => (
          <Reveal
            key={item.id}
            className="w-full sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
          >
            <ContactCard item={item} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
