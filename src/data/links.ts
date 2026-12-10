const BASE = import.meta.env.BASE_URL;

export const site = {
  name: "Andika Febriyansyah",
  title: "Electrical Engineer",
  url: "https://AndikaFebriyansyah.github.io/",
  email: "andikamsib10@gmail.com",
  github: "https://github.com/AndikaFebriyansyah",
  githubHandle: "AndikaFebriyansyah",
  linkedin: "https://www.linkedin.com/in/andika-febriyansyah-083828307/",
  linkedinHandle: "andika-febriyansyah",
  cv: `${BASE}CV-Andika-Febriyansyah.pdf`,
  // TODO: ganti dengan username Instagram dan nomor WhatsApp asli (format 62..., tanpa + atau spasi)
  instagram: "https://instagram.com/andikka_f",
  instagramHandle: "@andikka_f",
  whatsapp: "https://wa.me/62881024481170",
  whatsappNumber: "+62 881024481170",
} as const;

export const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
] as const;
