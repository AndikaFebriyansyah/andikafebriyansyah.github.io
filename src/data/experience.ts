import type { Experience } from "../types";
import { asset } from "../lib/utils";

export const experience: Experience[] = [
  {
    id: "ksm-informatics",
    icon: "team",
    role: "Informatics Division Staff",
    org: "KSM Mekatronik UPN Veteran Jakarta",
    image: {
      src: asset("images/experience/logo-mekatronik.webp"),
    },
    badges: ["Organization", "Student"],
    start: "2023-10",
    end: "2025-01",

    achievements: [
      "Developed firmware logic and control algorithms for robotics systems.",
      "Developed IoT backends for real-time monitoring and remote device control via cloud platforms.",
      "Finalist Robotics Tournament 2024 (PRSI).",
      "3rd Place Hackathon 2024 (United Tractors).",
    ],
    link: {
      href: "https://www.mekatronika-upnvj.my.id/",
      label: "Visit Website",
    },
  },

  {
    id: "lab-assistant",
    icon: "work",
    role: "Microprocessor-Based Systems Practicum Assistant",
    org: "UPN Veteran Jakarta",
    image: {
      src: asset("images/experience/logo-upnvj.webp"),
    },
    badges: ["Work", "Contract"],
    start: "2025-04",
    end: "2025-07",
    achievements: [
      "Developed learning modules for microprocessor-based temperature control systems.",
      "Mentored 90+ students on hardware integration and firmware programming.",
    ],
    link: {
      href: "https://elektro-ft.upnvj.ac.id/",
      label: "Visit Website",
    },
  },

  {
    id: "pushansiber-internship",
    icon: "work",
    role: "Electrical Engineer",
    org: "Ministry of Defense of the Republic of Indonesia",
    image: {
      src: asset("images/experience/logo-kemhan.webp"),
    },
    badges: ["Work", "Internship"],
    start: "2025-07",
    end: "2025-09",
    achievements: [
      "Developed an IoT-based biometric attendance system to close security gaps in manual registration.",
      "Implemented it with an ESP32 and AS608 fingerprint sensor, integrated with Google Workspace for real-time logging.",
    ],
    link: {
      href: "https://www.kemhan.go.id/",
      label: "Visit Website",
    },
  },
  {
    id: "ksm-rnd",
    icon: "team",
    role: "Research and Development Division Staff",
    org: "KSM Mekatronik UPN Veteran Jakarta",
    image: {
      src: asset("images/experience/logo-mekatronik.webp"),
    },
    badges: ["Organization", "Student"],
    start: "2025-01",
    end: "2026-01",
    achievements: [
      "Designed technical testing protocols for hardware reliability, sensor accuracy, and power efficiency in mechatronics applications.",
      "Developed modules and research documentation on control systems and electronic circuit design.",
    ],
    link: {
      href: "https://www.mekatronika-upnvj.my.id/",
      label: "Visit Website",
    },
  },
  {
    id: "upnvj-bachelor",
    icon: "education",
    role: "Bachelor of Engineering, Electrical Engineering",
    org: "UPN Veteran Jakarta",
    image: {
      src: asset("images/experience/logo-upnvj.webp"),
    },
    badges: ["Education", "Student"],
    start: "2022-08",
    end: "2026-08",
    achievements: [
      "Led a team in IoT-based safe security system research project",
      "Developed firmware logic and IoT telemetry for a research project.",
      "GPA: 3.76 / 4.00 (Cum Laude)",
    ],
    link: {
      href: "https://www.upnvj.ac.id/",
      label: "Visit Website",
    },
  },
];
