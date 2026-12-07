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
  location: "Indonesia",
  cv: `${BASE}CV-Andika-Febriyansyah.pdf`,
  // TODO: ganti dengan ID form Formspree asli
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
} as const;

export const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
