import type { Certification } from "../types";
import { asset } from "../lib/utils";

export const certifications: Certification[] = [
  {
    title: "Microprocessor-based Systems Practicum Assistant (UPNVJ)",
    label: "Microprocessor-based Systems Practicum Assistant (UPNVJ)",
    image: asset("images/certifications/certification-aslab.webp"),
    width: 800,
    height: 565,
    kind: "certificate",
  },
  {
    title: "3rd Place Hackathon 2024 (United Tractors)",
    label: "3rd Place Hackathon 2024 (United Tractors)",
    image: asset("images/certifications/award-ut.webp"),
    width: 800,
    height: 565,
    kind: "certificate",
    award: true,
  },
  {
    title: "Finalist Robotics Tournament 2024 (PRSI)",
    label: "Finalist Robotics Tournament 2024 (PRSI)",
    image: asset("images/certifications/award-prsi.webp"),
    width: 800,
    height: 565,
    kind: "certificate",
    award: true,
  },
  {
    title: "Internship (Ministry of Defense of the Republic of Indonesia)",
    label: "Internship (Ministry of Defense of the Republic of Indonesia)",
    image: asset("images/certifications/certification-kemhan.webp"),
    width: 1240,
    height: 1754,
    kind: "certificate",
  },
  {
    title: "Operating Systems Basics (Cisco)",
    image: asset("images/certifications/operating-systems-basics.webp"),
    width: 800,
    height: 800,
    kind: "badge",
    url: "https://www.credly.com/badges/5c5ba2d4-5b74-4b29-b336-03885c3fd720",
  },
  {
    title: "AutoCAD Electrical from Beginner to Expert (tutorialspoint)",
    label: "AutoCAD Electrical from Beginner to Expert (tutorialspoint)",
    image: asset("images/certifications/autocad-electrical.webp"),
    width: 800,
    height: 565,
    kind: "certificate",
  },
  {
    title: "AutoCAD Advanced and Comprehensive Training (tutorialspoint)",
    label: "AutoCAD Advanced and Comprehensive Training (tutorialspoint)",
    image: asset("images/certifications/autocad-training.webp"),
    width: 800,
    height: 565,
    kind: "certificate",
  },
];
