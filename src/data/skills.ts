import type { Certification, SkillCategory } from "../types";

export const skillCategories: SkillCategory[] = [
  { id: "hardware", label: "Hardware", items: ["ESP32", "Arduino", "PLC"] },
  {
    id: "programming",
    label: "Programming",
    items: ["C/C++", "Python", "JavaScript"],
  },
  {
    id: "iot",
    label: "IoT",
    items: ["Blynk", "ThingSpeak", "Google Cloud Pub/Sub"],
  },
  {
    id: "control",
    label: "Control",
    items: ["MATLAB", "Simulink", "PID Tuning"],
  },
  {
    id: "tools",
    label: "Tools",
    items: ["Arduino IDE", "VS Code", "Microsoft Office", "Google Workspace"],
  },
];

// Kosongkan jika belum ada: bagian Certifications otomatis disembunyikan.
export const certifications: Certification[] = [
  // { title: "Nama sertifikat", issuer: "Penerbit", year: "2025", url: "https://..." },
];
