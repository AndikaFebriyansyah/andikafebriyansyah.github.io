import type { TimelineGroup } from "../types";

export const experienceGroups: TimelineGroup[] = [
  {
    title: "Work Experience",
    entries: [
      {
        id: "ksm-mekatronik",
        icon: "team",
        location: "Jakarta, Indonesia",
        role: "R&D and Informatics Staff",
        org: "KSM Mekatronik UPN Veteran Jakarta",
        badges: ["Organization", "Completed"],
        start: "2023-10",
        end: "2026-01",
        description:
          "Staff in the Research and Development and Informatics divisions, working on hardware testing, control systems, and IoT infrastructure.",
        achievements: [
          "Designed technical testing protocols for hardware reliability, sensor accuracy, and power efficiency.",
          "Wrote modules and documentation on control systems and electronic circuit design.",
          "Developed firmware logic and control algorithms for robotics systems.",
          "Built IoT backends for real-time monitoring and remote device control via cloud platforms.",
        ],
      },
      {
        id: "pushansiber-internship",
        icon: "work",
        location: "Jakarta, Indonesia",
        role: "Cyber Security Engineer",
        org: "Ministry of Defense of the Republic of Indonesia",
        badges: ["Internship", "Completed"],
        start: "2025-07",
        end: "2025-09",
        description:
          "Internship at the Cyber Defense Center (Pushansiber), replacing manual visitor registration with an IoT-based system.",
        achievements: [
          "Designed an IoT-based biometric attendance system to close security gaps in manual registration.",
          "Implemented it with an ESP32 and AS608 fingerprint sensor, integrated with Google Workspace for real-time logging.",
        ],
      },
      {
        id: "lab-assistant",
        icon: "work",
        location: "Jakarta, Indonesia",
        role: "Microcontroller Laboratory Assistant",
        org: "UPN Veteran Jakarta", // TODO: samakan dengan CV
        badges: ["Assistant", "Completed"],
        start: "2025-04",
        end: "2025-07",
        description:
          "Laboratory assistant for microcontroller courses, covering module development and student mentoring.",
        achievements: [
          "Developed learning modules for microcontroller-based temperature control systems.",
          "Mentored students on hardware integration and firmware programming.",
        ],
      },
    ],
  },
  {
    title: "Education",
    entries: [
      {
        id: "upnvj-bachelor",
        icon: "education",
        location: "Jakarta, Indonesia",
        role: "Bachelor of Engineering, Electrical Engineering",
        org: "UPN Veteran Jakarta",
        badges: ["Education", "Graduated"],
        start: "2022-08",
        end: "2026-08",
        description:
          "Electrical Engineering graduate specializing in Electronics and Control Systems.",
        achievements: ["GPA 3.76 / 4.00 (Cum Laude)"],
        link: { href: "https://www.upnvj.ac.id", label: "Visit website" },
      },
    ],
  },
];
