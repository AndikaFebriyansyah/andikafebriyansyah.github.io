import { asset } from "../lib/utils";
import type { FocusWord } from "../types";

export const hero = {
  name: "Andika Febriyansyah",
  degreeLeft: "S1-Teknik",
  degreeRight: "Elektro",
  gpa: "GPA: 3.76 / 4.00 (Cum Laude)",
  background: asset("images/hero/hero-bg.webp"),
  photo: asset("images/hero/hero-photo.webp"),
} as const;

export const focusWords: FocusWord[] = [
  { key: "embedded", text: "Embedded System" },
  { key: "iot", text: "Internet of Things" },
  { key: "automation", text: "Automation" },
  { key: "control", text: "Control System" },
];
