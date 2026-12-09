import { site } from "./links";
import type { ContactItem } from "../types";

// Urutan di sini = urutan tampil. Tiga item pertama jadi baris pertama, sisanya baris kedua.
// Ubah teks "description" sesuai keinginan.
export const contactItems: ContactItem[] = [
  {
    id: "email",
    label: "Email",
    handle: site.email,
    description: "My primary contact for job offers, projects, and collaboration.",
    href: `mailto:${site.email}`,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: site.linkedinHandle,
    description: "Learn more about my professional background and experience.",
    href: site.linkedin,
  },
  {
    id: "github",
    label: "GitHub",
    handle: site.githubHandle,
    description: "Find my public projects, source code, and contributions here.",
    href: site.github,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: site.instagramHandle,
    description: "Follow me to see my daily life and project documentation.",
    href: site.instagram,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: site.whatsappNumber,
    description: "For quick and direct conversation, send me a message anytime.",
    href: site.whatsapp,
  },
];
