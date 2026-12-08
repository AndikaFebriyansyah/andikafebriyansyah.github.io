import { asset } from "../lib/utils";
import { site } from "./links";
import type { Project } from "../types";

// TODO: Responsibilities dan techStack di bawah masih teks sementara yang sama
// untuk semua proyek (dari index.html lama). Ganti sesuai kenyataan.
const placeholder = {
  responsibilities:
    "Led the team, designed the electronic schematic, and programmed the ESP32 firmware.",
  techStack: ["ESP32", "HC-SR04", "HW-201", "SG90"],
};

export const projects: Project[] = [
  {
    id: "pick-and-place-poltek",
    status: "WORK",
    statusColor: "#ffd310",
    year: "2026",
    org: "POLTEK",
    title: ["Pick and Place Robot"],
    summary: "Programmed ESP32 firmware to control an automated item picking robot.",
    banner: asset("images/projects/automation/automation-bg.webp"),
    detail: {
      title: "Pick and Place Robot",
      githubUrl: site.github,
      ...placeholder,
    },
  },
  {
    id: "plts-bbpvp-bekasi",
    status: "WORKSHOP",
    statusColor: "#26ff0a",
    year: "2026",
    org: "BBPVP BEKASI",
    title: ["Implementation of an Off-Grid Solar Power System"],
    summary: "Implementing a system ranging from solar panels to lighting loads.",
    banner: asset("images/projects/plts/plts-bg.webp"),
    detail: {
      title: "Implementation of an Off-Grid Solar Power System",
      githubUrl: site.github,
      ...placeholder,
    },
  },
  {
    id: "snn-upnvj",
    status: "THESIS",
    statusColor: "#0b75ff",
    year: "2026",
    org: "UPNVJ",
    title: [
      "OPTIMIZATION OF FINGERPRINT RECOGNITION SYSTEM PERFORMANCE ON OPTICAL FINGERPRINT SENSOR USING SIAMESE NEURAL NETWORK (SNN)",
    ],
    titleSize: "2rem",
    labelY: "20px",
    summary:
      "Designing and implementing a fingerprint recognition system using Siamese Neural Networks.",
    banner: asset("images/projects/skripsi/skripsi-bg.webp"),
    detail: {
      title:
        "Optimization of Fingerprint Recognition System Performance on Optical Fingerprint Sensor Using Siamese Neural Network (SNN)",
      githubUrl: site.github,
      ...placeholder,
    },
  },
  {
    id: "attendance-pushansiber",
    status: "WORK",
    statusColor: "#ffd310",
    year: "2025",
    org: "PUSHANSIBER",
    title: ["Implementation an attendance system using fingerprint biometrics"],
    // TODO: summary lama di index.html menyebut PS3 controller (salin-tempel), ganti sesuai proyek.
    summary: "IoT attendance system with fingerprint verification, logged to Google Workspace.",
    banner: asset("images/projects/absensi/absensi-bg.webp"),
    detail: {
      title: "IoT Attendance System with Fingerprint Verification",
      githubUrl: site.github,
      ...placeholder,
    },
  },
  {
    id: "sumo-unisma",
    status: "COMPETITION",
    statusColor: "#ff0b0b",
    year: "2024",
    org: "UNISMA",
    title: ["Sumo Robot", "Robotics Competition"],
    summary: "Programmed ESP32 firmware to control a robot via PlayStation 3 controller.",
    banner: asset("images/projects/unisma/unisma-bg.webp"),
    // TODO: tambahkan gallery setelah file foto UNISMA ada di assets/images/projects/unisma/
    detail: {
      title: "Sumo Robot, UNISMA Robotics Competition",
      githubUrl: site.github,
      ...placeholder,
    },
  },
  {
    id: "sumo-prsi",
    status: "COMPETITION",
    statusColor: "#ff0b0b",
    year: "2024",
    org: "PRSI",
    title: ["Sumo Robot Indonesian", "Robotics Tournament"],
    summary: "Programmed ESP32 firmware to control a robot via Android App using MIT App Inventor.",
    banner: asset("images/projects/prsi/prsi-bg.webp"),
    gallery: {
      back: {
        src: asset("images/projects/prsi/prsi-design.webp"),
        alt: "3D CAD model of the sumo robot chassis with large wheels on both sides, a front blade, and a flat top deck",
      },
      front: {
        src: asset("images/projects/prsi/prsi-team.webp"),
        alt: "Five team members standing together in front of the Indonesian Robotics Tournament backdrop, holding their sumo robot",
      },
    },
    detail: {
      title: "Sumo Robot Indonesian Robotics Tournament",
      githubUrl: site.github,
      ...placeholder,
    },
  },
];
