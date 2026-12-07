import type { FocusWord } from "../types";

export const profile = {
  name: "Andika Febriyansyah",
  degreeLeft: "S1-Teknik",
  degreeRight: "Elektro",
  gpa: "GPA: 3.76 / 4.00 (Cum Laude)",
  photoAlt: "Foto Andika Febriyansyah",
} as const;

export const focusWords: FocusWord[] = [
  { key: "embedded", text: "Embedded System" },
  { key: "iot", text: "Internet of Things" },
  { key: "automation", text: "Automation" },
  { key: "control", text: "Control System" },
];
