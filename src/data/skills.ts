import {
  siArduino,
  siAutocad,
  siAutodesk,
  siDiagramsdotnet,
  siEagle,
  siEasyeda,
  siEspressif,
  siFastapi,
  siFigma,
  siFlask,
  siGithubactions,
  siGooglecolab,
  siJavascript,
  siKaggle,
  siKeras,
  siLabview,
  siMqtt,
  siNextdotjs,
  siNumpy,
  siOpencv,
  siPandas,
  siPlatformio,
  siProteus,
  siPytorch,
  siReact,
  siScikitlearn,
  siSqlite,
  siStmicroelectronics,
  siTailwindcss,
  siTelegram,
  siTensorflow,
  siVite,
  type SimpleIcon,
} from "simple-icons";
import type { Skill, SkillCategory } from "../types";

// Warna merek yang terlalu gelap (mis. hitam) hampir tak terlihat di latar gelap, jadi diterangkan
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const lighten = (hex: string, amount: number) =>
  "#" +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - amount) + 255 * amount)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");
const readable = (hex: string) => (luminance(hex) < 0.14 ? lighten(hex, 0.55) : hex);

// Logo merek dari paket simple-icons (icon.path = bentuk, icon.hex = warna resmi)
const brand = (icon: SimpleIcon, name = icon.title): Skill => ({
  name,
  icon: icon.path,
  color: readable(`#${icon.hex}`),
});

// Ikon garis sederhana untuk skill yang tidak punya logo merek
const line = (name: string, icon: string, color: string): Skill => ({
  name,
  icon,
  style: "line",
  color,
});

const shapes = {
  wifi: "M12 20h.01 M2 8.82a15 15 0 0 1 20 0 M5 12.859a10 10 0 0 1 14 0 M8.5 16.429a5 5 0 0 1 7 0",
  chart: "M3 3v18h18 M7 15l4-5 3 3 5-7",
  bars: "M3 3v16a2 2 0 0 0 2 2h16 M18 17V9 M13 17V5 M8 17v-3",
  phone: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M12 18h.01",
  terminal: "M4 17l6-6-6-6 M12 19h8",
  sliders: "M21 4h-7 M10 4H3 M21 12h-9 M8 12H3 M21 20h-5 M12 20H3 M14 2v4 M8 10v4 M16 18v4",
  fuzzy: "M3 19l5-13 5 13 M10 19l5-13 5 13",
  waveform: "M2 12h3l2-6 3 12 3-9 2 3h7",
  sigma:
    "M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2",
  blocks: "M3 4h7v6H3z M14 14h7v6h-7z M10 7h4a2 2 0 0 1 2 2v5",
  plc: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M7 9h2 M7 13h2 M12 9h5 M12 13h5",
  ladder: "M7 3v18 M17 3v18 M7 8h10 M7 13h10 M7 18h10",
  squarecode:
    "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M10 9l-3 3 3 3 M14 9l3 3-3 3",
  factory:
    "M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z M17 18h1 M12 18h1 M7 18h1",
  braces:
    "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1 M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
  eye: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  network:
    "M16 16h6v6h-6z M2 16h6v6H2z M9 2h6v6H9z M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3 M12 12V8",
  swap: "M8 3 4 7l4 4 M4 7h16 M16 21l4-4-4-4 M20 17H4",
  code: "M16 18l6-6-6-6 M8 6l-6 6 6 6",
  cpu: "M12 20v2 M12 2v2 M17 20v2 M17 2v2 M2 12h2 M2 17h2 M2 7h2 M20 12h2 M20 17h2 M20 7h2 M7 20v2 M7 2v2 M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 8h8v8H8z",
  zap: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
  play: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M10 8l6 4-6 4z",
  palette:
    "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z M13.5 6.5h.01 M17.5 10.5h.01 M6.5 12.5h.01 M8.5 7.5h.01",
  document:
    "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z M14 2v4a2 2 0 0 0 2 2h4 M10 9H8 M16 13H8 M16 17H8",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
};

// Urutan = urutan tombol filter dan kartu. Kategori tanpa skill tidak ditampilkan.
// Di dalam kategori, skill diurutkan menurut kemiripan kegunaan.
export const skillCategories: SkillCategory[] = [
  {
    id: "embedded",
    label: "Embedded & IoT",
    description:
      "I build microcontroller-based devices that sense, control, and send data to the cloud, from firmware to real-time monitoring.",
    items: [
      // papan, protokol, platform, antarmuka, lalu alat pemrograman
      brand(siEspressif, "ESP32"),
      brand(siArduino),
      brand(siStmicroelectronics, "STM32"),
      brand(siMqtt),
      line("Blynk", shapes.wifi, "#23c48e"),
      line("ThingSpeak", shapes.chart, "#38bdf8"),
      brand(siTelegram, "Telegram Bot"),
      line("MIT App Inventor", shapes.phone, "#8bc34a"),
      line("Arduino IDE", shapes.terminal, "#00979d"),
      brand(siPlatformio),
    ],
  },
  {
    id: "control",
    label: "Control & Automation",
    description:
      "I design, simulate, and tune control systems, then implement them on industrial and embedded hardware.",
    items: [
      // algoritma, perangkat lunak rekayasa, lalu pemrograman dan simulasi industri
      line("PID Tuning", shapes.sliders, "#a78bfa"),
      line("Fuzzy Logic (Mamdani)", shapes.fuzzy, "#f472b6"),
      line("Kalman Filter", shapes.waveform, "#34d399"),
      line("MATLAB", shapes.sigma, "#e16737"),
      line("Simulink", shapes.blocks, "#3b82f6"),
      brand(siLabview),
      line("PLC", shapes.plc, "#facc15"),
      line("Ladder Logic", shapes.ladder, "#f59e0b"),
      line("CODESYS", shapes.squarecode, "#fb923c"),
      line("Factory I/O", shapes.factory, "#22d3ee"),
    ],
  },
  {
    id: "web",
    label: "Website",
    description:
      "I build responsive web interfaces and the APIs behind them, including this portfolio.",
    items: [
      // frontend, backend, database, lalu deployment
      brand(siReact),
      brand(siNextdotjs),
      brand(siVite),
      brand(siTailwindcss),
      brand(siFastapi),
      brand(siFlask),
      line("REST API", shapes.braces, "#34d399"),
      brand(siSqlite),
      brand(siGithubactions),
    ],
  },
  {
    id: "ai",
    label: "AI & Data",
    description:
      "I apply machine learning and computer vision to real problems, from fingerprint recognition with Siamese networks to data analysis and visualization.",
    items: [
      // framework, visi, teknik, data, lalu tempat menjalankan
      brand(siTensorflow),
      brand(siKeras),
      brand(siPytorch),
      brand(siScikitlearn),
      brand(siOpencv),
      line("Computer Vision", shapes.eye, "#22d3ee"),
      line("Siamese Neural Network", shapes.network, "#c084fc"),
      line("Transfer Learning", shapes.swap, "#fb7185"),
      brand(siPandas),
      brand(siNumpy),
      line("Matplotlib", shapes.bars, "#3b8bc4"),
      line("Data Visualization", shapes.chart, "#38bdf8"),
      brand(siGooglecolab),
      brand(siKaggle),
    ],
  },
  {
    id: "electronics",
    label: "Electronics & CAD",
    description:
      "I design and simulate circuits and mechanical parts before building them, from schematics and PCBs to 3D models.",
    items: [
      // skema dan PCB, simulator, lalu CAD
      brand(siEagle),
      brand(siEasyeda),
      line("Fritzing", shapes.zap, "#f87171"),
      brand(siProteus),
      line("Cirkit Designer", shapes.cpu, "#22c55e"),
      line("Wokwi", shapes.play, "#14b8a6"),
      brand(siAutodesk, "Fusion 360"),
      brand(siAutocad, "AutoCAD"),
    ],
  },
  {
    id: "tools",
    label: "Tools & Productivity",
    description:
      "The everyday tools I use to write code, design interfaces and diagrams, and document my work.",
    items: [
      // editor, desain visual dan diagram, lalu perkantoran
      line("VS Code", shapes.code, "#007acc"),
      brand(siFigma),
      line("Canva", shapes.palette, "#00c4cc"),
      brand(siDiagramsdotnet, "draw.io"),
      line("Microsoft Office", shapes.document, "#d83b01"),
      line("Google Workspace", shapes.grid, "#4285f4"),
    ],
  },
];

export const languages = [
  { name: "JavaScript", icon: siJavascript.path, color: `#${siJavascript.hex}` },
  { name: "TypeScript", image: "images/skills/typescript.webp", width: 512, height: 288 },
  { name: "Python", image: "images/skills/python.webp", width: 416, height: 288 },
  { name: "C", image: "images/skills/c.webp", width: 1024, height: 576 },
  { name: "C++", image: "images/skills/cpp.webp", width: 512, height: 288 },
];
