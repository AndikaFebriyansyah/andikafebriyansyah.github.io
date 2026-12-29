import type { CSSProperties, SVGProps } from "react";
import { skillCategories } from "../data/skills";
import type { Skill } from "../types";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      className="block size-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const GithubIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </Icon>
);

export const LinkedinIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </Icon>
);

export const MailIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Icon>
);

// CloseIcon: ukuran 18px lewat class
export const CloseIcon = (props: IconProps) => (
  <Icon strokeWidth={2.5} className="block size-4.5" {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
);

export const TeamIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);

export const WorkIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    <rect width="20" height="14" x="2" y="6" rx="2" />
  </Icon>
);

export const EducationIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
    <path d="M22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </Icon>
);

export const InstagramIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </Icon>
);

/** Gelembung chat dengan gagang telepon di dalamnya (versi garis dari logo WhatsApp) */
export const WhatsappIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    <g transform="translate(6.4 6.2) scale(0.5)">
      <path
        strokeWidth={4}
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      />
    </g>
  </Icon>
);

export const ArrowUpRightIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </Icon>
);

export const GlobeIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </Icon>
);

export const ExternalLinkIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </Icon>
);

export const CalendarIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </Icon>
);

export const TrophyIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </Icon>
);

/* ----- TechStack: ikon tech stack di pop up proyek ----- */

const chip =
  "M12 20v2 M12 2v2 M17 20v2 M17 2v2 M2 12h2 M2 17h2 M2 7h2 M20 12h2 M20 17h2 M20 7h2 M7 20v2 M7 2v2 M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 8h8v8H8z";

// Ikon yang tidak ada di daftar Skills
const extras: Skill[] = [
  {
    name: "Wi-Fi",
    style: "line",
    color: "#0ea5e9",
    icon: "M12 20h.01 M2 8.82a15 15 0 0 1 20 0 M5 12.859a10 10 0 0 1 14 0 M8.5 16.429a5 5 0 0 1 7 0",
  },
  {
    name: "BTS7960",
    style: "line",
    color: "#dc2626",
    icon: "M5 3v18 M19 3v18 M5 12h4 M15 12h4 M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 6h4 M3 18h4 M17 6h4 M17 18h4",
  },
  {
    name: "PS3 Controller",
    style: "line",
    color: "#2563eb",
    icon: "M6 11h4 M8 9v4 M15 12h.01 M18 10h.01 M17.32 5H6.68a4 4 0 0 0-3.978 3.59C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.500-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.41A4 4 0 0 0 17.32 5z",
  },
  {
    name: "Bluetooth",
    style: "line",
    color: "#0082fc",
    icon: "M7 7l10 10-5 5V2l5 5L7 17",
  },
  { name: "BTS7960", style: "line", color: "#dc2626", icon: chip },
  {
    name: "Worm Gear Motor",
    style: "line",
    color: "#d97706",
    icon: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M4.9 4.9 7 7 M17 17l2.1 2.1 M19.1 4.9 17 7 M7 17l-2.1 2.1",
  },
  {
    name: "WebSocket",
    style: "line",
    color: "#10b981",
    icon: "M8 3 4 7l4 4 M4 7h16 M16 21l4-4-4-4 M20 17H4",
  },
  {
    name: "Angle Sensor",
    style: "line",
    color: "#8b5cf6",
    icon: "M3 20h18 M3 20 15 6 M10 20a7 7 0 0 0-2.4-5.3",
  },
  { name: "LCD I2C", style: "line", color: "#0284c7", icon: "M3 6h18v12H3z M6 10h12 M6 14h8" },
  {
    name: "MicroSD",
    style: "line",
    color: "#ea580c",
    icon: "M6 2h9l3 3v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z M9 6v3 M12 6v3 M15 7v2",
  },
  {
    name: "BH1750",
    style: "line",
    color: "#eab308",
    icon: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 2v2 M12 20v2 M2 12h2 M20 12h2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4",
  },
  {
    name: "MQ-2 / MQ-7 / MQ-135",
    style: "line",
    color: "#06b6d4",
    icon: "M12.8 19.6A2 2 0 1 0 14 16H2 M17.5 8a2.5 2.5 0 1 1 2 4H2 M9.8 4.4A2 2 0 1 1 11 8H2",
  },
  {
    name: "Dust Sensor",
    style: "line",
    color: "#a16207",
    icon: "M5 7h.01 M12 5h.01 M18 8h.01 M8 12h.01 M15 13h.01 M5 17h.01 M11 19h.01 M19 18h.01",
  },
  {
    name: "DFRobot O2",
    style: "line",
    color: "#0ea5e9",
    icon: "M8 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M15 11a2 2 0 1 1 4 0c0 2-4 3-4 6h4",
  },
  {
    name: "AS608",
    style: "line",
    color: "#2563eb",
    icon: "M5 11a7 7 0 0 1 14 0v3 M8 20a12 12 0 0 1-1-5v-4a5 5 0 0 1 10 0v4a5 5 0 0 0 1 3 M12 11v4a9 9 0 0 0 2 6",
  },
  {
    name: "HC-SR04",
    style: "line",
    color: "#0891b2",
    icon: "M7 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M17 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  },
  {
    name: "HW-201",
    style: "line",
    color: "#dc2626",
    icon: "M5 12h.01 M9 8a6 6 0 0 1 0 8 M13 5a10 10 0 0 1 0 14 M17 2a14 14 0 0 1 0 20",
  },
  { name: "SG90", style: "line", color: "#1d4ed8", icon: "M4 9h16v11H4z M9 9V6h6v3 M12 6V3h6" },
  { name: "OLED", style: "line", color: "#0d9488", icon: "M3 5h18v14H3z M7 10h10 M7 14h6" },
  {
    name: "DS3231",
    style: "line",
    color: "#7c3aed",
    icon: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2",
  },
  {
    name: "Google Apps Script",
    style: "line",
    color: "#4285f4",
    icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M10 13l-2 2 2 2 M14 13l2 2-2 2",
  },
  {
    name: "PySerial",
    style: "line",
    color: "#3776ab",
    icon: "M12 2v16 M9 5l3-3 3 3 M12 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M12 15l-5-3V9 M5 5h4v4H5z M12 13l5-3V8 M17 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
  {
    name: "NEMA 23",
    style: "line",
    color: "#475569",
    icon: "M4 4h16v16H4z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 11.5v1 M6.5 6.5h.01 M17.5 6.5h.01 M6.5 17.5h.01 M17.5 17.5h.01",
  },
  {
    name: "TB6600",
    style: "line",
    color: "#16a34a",
    icon: "M4 3h16v13H4z M8 3v13 M12 3v13 M16 3v13 M6 16v5 M10 16v5 M14 16v5 M18 16v5",
  },
  {
    name: "Relay",
    style: "line",
    color: "#2563eb",
    icon: "M3 16h5 M16 16h5 M8 16l8-6 M8 16h.01 M16 16h.01 M7 4h10v4H7z",
  },
  {
    name: "Solenoid Valve",
    style: "line",
    color: "#7c3aed",
    icon: "M8 3h8v6H8z M12 9v4 M3 13l9 4-9 4z M21 13l-9 4 9 4z",
  },
  {
    name: "Solenoid",
    style: "line",
    color: "#7c3aed",
    icon: "M8 3h8v6H8z M12 9v4 M3 13l9 4-9 4z M21 13l-9 4 9 4z",
  },
  {
    name: "Pneumatic Gripper",
    style: "line",
    color: "#64748b",
    icon: "M8 3h8v7H8z M5 10h14 M7 10v5l3 3v3 M17 10v5l-3 3v3",
  },
  {
    name: "IR Sensor",
    style: "line",
    color: "#dc2626",
    icon: "M3 9h5v6H3z M11 8a6 6 0 0 1 0 8 M14.500 5a10 10 0 0 1 0 14 M18 2a14 14 0 0 1 0 20",
  },
  {
    name: "Proximity Sensor",
    style: "line",
    color: "#eab308",
    icon: "M3 8h10v8H3z M13 10h3v4h-3z M20 6v12",
  },
];

/** Ikon tanpa bingkai: abu-abu, lalu berwarna dan menampilkan nama di bawahnya saat disorot. */
export function TechStack({ items }: { items: string[] }) {
  const all = [...skillCategories.flatMap((category) => category.items), ...extras];

  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-8 pt-1 pb-7">
      {items.map((name) => {
        // Nama yang belum terdaftar memakai ikon chip
        const tech: Skill = all.find((skill) => skill.name === name) ?? {
          name,
          icon: chip,
          style: "line",
          color: "#12203a",
        };
        const isLine = tech.style === "line";

        return (
          <li
            key={name}
            tabIndex={0}
            className="group relative cursor-pointer"
            style={{ "--tech-color": tech.color } as CSSProperties}
          >
            <Icon
              className="size-8 text-[#8a97ab] transition duration-200 group-hover:scale-115 group-hover:text-(--tech-color) group-focus:scale-115 group-focus:text-(--tech-color)"
              fill={isLine ? "none" : "currentColor"}
              stroke={isLine ? "currentColor" : "none"}
            >
              <path d={tech.icon} />
            </Icon>
            <span className="pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 rounded-md bg-[#12203a] px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus:opacity-100">
              {name}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
