import type { TimelineEntry } from "../types";
import { asset } from "../lib/utils";

export const experience: TimelineEntry[] = [
  {
    id: "ksm-informatics",
    icon: "team",
    role: "Informatics Division Staff",
    org: "KSM Mekatronik UPN Veteran Jakarta",
    image: {
      src: asset("images/experience/logo-mekatronik.webp"),
      alt: "Logo KSM Mekatronik UPN Veteran Jakarta",
    },
    badges: ["Organization", "Student"],
    start: "2023-10",
    end: "2025-01",
    description:
      "Staff in the Informatics division, working on firmware, control algorithms, and IoT infrastructure.",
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
      alt: "Logo UPN Veteran Jakarta",
    },
    badges: ["Work", "Contract"],
    start: "2025-04",
    end: "2025-07",
    description:
      "Laboratory assistant for microprocessor courses, covering module development and student mentoring.",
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
      alt: "Logo Kemhan RI",
    },
    badges: ["Work", "Internship"],
    start: "2025-07",
    end: "2025-09",
    description:
      "Internship at the Cyber Defense Center (Pushansiber), replacing manual visitor registration with an IoT-based system.",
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
      alt: "Logo KSM Mekatronik UPN Veteran Jakarta",
    },
    badges: ["Organization", "Student"],
    start: "2025-01",
    end: "2026-01",
    description:
      "Staff in the Research and Development division, working on hardware testing and control system design.",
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
      alt: "Logo UPN Veteran Jakarta",
    },
    badges: ["Education", "Student"],
    start: "2022-08",
    end: "2026-08",
    description: "Electrical Engineering graduate specializing in Electronics and Control Systems.",
    achievements: ["GPA 3.76 / 4.00 (Cum Laude)"],
    link: {
      href: "https://www.upnvj.ac.id/",
      label: "Visit Website",
    },
  },
];
