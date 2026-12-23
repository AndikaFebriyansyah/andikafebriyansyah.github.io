import { asset } from "../lib/utils";
import { site } from "./links";
import type { Project } from "../types";

// TODO: Responsibilities dan techStack di bawah masih teks sementara yang sama
// untuk semua proyek (dari index.html lama). Ganti sesuai kenyataan.

export const projects: Project[] = [
  {
    id: "pick-and-place-poltek",
    status: "FREELANCE",
    statusColor: "#ffd310",
    year: "2026",
    org: "POLTEK",
    title: ["Pick and Place Robot"],
    summary: "Programmed ESP32 firmware to control an automated item picking robot.",
    banner: asset("images/projects/automation/automation-bg.webp"),
    detail: {
      title: "Pick and Place Robot",
      responsibilities: "Embedded Dev",
      techStack: [
        "ESP32",
        "BTS7960",
        "Worm Gear Motor",
        "Wi-Fi",
        "Arduino IDE",
        "MIT App Inventor",
      ],
      githubUrl: site.github,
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
      responsibilities: "Embedded Dev",
      techStack: [
        "ESP32",
        "BTS7960",
        "Worm Gear Motor",
        "Wi-Fi",
        "Arduino IDE",
        "MIT App Inventor",
      ],
      githubUrl: site.github,
    },
  },
  {
    id: "snn-upnvj",
    status: "UNDERGRADUATE THESIS",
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
      responsibilities: "Embedded Dev",
      techStack: [
        "ESP32",
        "BTS7960",
        "Worm Gear Motor",
        "Wi-Fi",
        "Arduino IDE",
        "MIT App Inventor",
      ],
      githubUrl: site.github,
    },
  },
  {
    id: "attendance-pushansiber",
    status: "INTERNSHIP",
    statusColor: "#ffd310",
    year: "2025",
    org: "PUSHANSIBER",
    title: ["Implementation an attendance system using fingerprint biometrics"],
    // TODO: summary lama di index.html menyebut PS3 controller (salin-tempel), ganti sesuai proyek.
    summary: "IoT attendance system with fingerprint verification, logged to Google Workspace.",
    banner: asset("images/projects/presensi/presensi-bg.webp"),
    detail: {
      title: "IoT Attendance System with Fingerprint Verification",
      responsibilities: "Embedded Dev",
      techStack: [
        "ESP32",
        "BTS7960",
        "Worm Gear Motor",
        "Wi-Fi",
        "Arduino IDE",
        "MIT App Inventor",
      ],
      githubUrl: site.github,
    },
  },
  {
    id: "safe-security",
    status: "RESEARCH",
    statusColor: "#26ff0a",
    year: "2025",
    org: "UPNVJ",
    title: ["IoT-Based Safe Security System with Fingerprint Verification"],
    summary:
      "Led a project team in developing an IoT-based smart safe security system using ESP32 and Telegram integration.",
    banner: asset("images/projects/safe/safe-bg.webp"),
    gallery: {
      aspect: "1 / 1",
      back: {
        src: asset("images/projects/safe/safe-design.webp"),
        top: "-4%",
        left: "-5%",
        width: "85%",
        ratio: "400 / 250",
        z: 0,
      },
      front: {
        src: asset("images/projects/safe/safe-telegram.webp"),
        top: "41%",
        left: "50%",
        width: "50%",
        ratio: "275 / 350",
        z: 1,
      },
    },
    detail: {
      title: "IoT-Based Safe Security System with Fingerprint Verification",
      responsibilities: "Circuit Design, Embedded Dev, and IoT Dev",
      techStack: [
        "ESP32",
        "AS608",
        "HC-SR04",
        "HW-201",
        "SG90",
        "OLED",
        "Wi-Fi",
        "Arduino IDE",
        "Telegram Bot",
        "Cirkit Designer",
      ],
      period: "March 2025 - July 2025",
      problem:
        "Conventional safes rely on physical keys or number combinations, which can be lost, forgotten, or broken into, and they do not alert the owner when someone tries to open them.",
      approach:
        "I designed the circuit schematic, developed the ESP32 firmware, and integrated a Telegram bot for user enrollment and real-time notifications. The safe combines AS608 fingerprint verification, ultrasonic item detection, an infrared door sensor, and a servo lock.",
      outcome:
        "Built a working prototype that locks automatically, raises an alarm after three failed attempts, and reports access and item activity to Telegram. Functional testing showed response times within 1 second of the design targets.",
      githubUrl: "https://github.com/AndikaFebriyansyah/Smart-Safe",
    },
  },
  {
    id: "algae-research",
    status: "RESEARCH",
    statusColor: "#26ff0a",
    year: "2025",
    org: "UPNVJ",
    title: ["Aqua Algae Research"],
    summary:
      "Developing ESP32 firmware and IoT telemetry to synchronize real-time data collection in support of research on sustainable biofuels and bioplastics.",
    banner: asset("images/projects/algae/algae-bg.webp"),
    gallery: {
      aspect: "1 / 1",
      back: {
        src: asset("images/projects/algae/algae-dashboard.webp"),
        top: "-2%",
        left: "0%",
        width: "90%",
        ratio: "440 / 250",
        z: 0,
      },
      front: {
        src: asset("images/projects/algae/algae-aquarium.webp"),
        top: "45%",
        left: "50%",
        width: "53%",
        ratio: "393 / 412",
        z: 1,
      },
    },
    detail: {
      title: "Aqua Algae Research",
      responsibilities: "Embedded Dev and IoT Dev",
      techStack: [
        "ESP32",
        "MQ-2 / MQ-7 / MQ-135",
        "DFRobot O2",
        "Dust Sensor",
        "BH1750",
        "Wi-Fi",
        "Arduino IDE",
      ],
      period: "October 2024 - March 2025",
      problem:
        "Urban air pollution raises CO₂ levels, especially where green space is limited. This research explored whether Spirulina algae could be used in an air purifier, which requires continuous monitoring of air quality and growth conditions.",
      approach:
        "In a team of four, I developed the ESP32 firmware and integrated it with a monitoring dashboard. The sensor system covers CO₂, CO, O₂, combustible gases, dust, and light intensity around a Spirulina culture.",
      outcome:
        "Successfully implemented an IoT monitoring system on campus with a real-time dashboard. Initial observations showed lower CO, CO₂, and dust levels and higher O₂ levels around the Spirulina unit, providing a basis for further controlled testing.",
      githubUrl: "https://github.com/Firatzzz/AquaAlgaeResearch",
    },
  },
  {
    id: "hackacton-ut",
    status: "COMPETITION",
    statusColor: "#ff0b0b",
    year: "2024",
    org: "UNITED TRACTORS",
    orgSize: "3rem",
    title: ["Automatic Grader Differential Lock System"],
    summary:
      "Developed ESP32 firmware, a data logging system, and a telemetry system to optimize traction control in heavy equipment, improve vehicle stability, and enhance operational safety.",
    banner: asset("images/projects/ut/ut-bg.webp"),
    gallery: {
      aspect: "1 / 1",
      back: {
        src: asset("images/projects/ut/ut-team.webp"),

        top: "-2  %",
        left: "-5%",
        width: "85%",
        ratio: "300 / 200",
        z: 1,
      },
      front: {
        src: asset("images/projects/ut/ut-design.webp"),

        top: "50%",
        left: "35%",
        width: "70%",
        ratio: "450 / 350",
        z: 0,
      },
    },
    detail: {
      title: "Automatic Grader Differential Lock System",
      responsibilities: "Embedded Dev and IoT Dev",
      techStack: [
        "ESP32",
        "Angle Sensor",
        "LCD I2C",
        "MicroSD",
        "Wi-Fi",
        "WebSocket",
        "Arduino IDE",
      ],
      period: "September 2024 - November 2024",
      overview:
        "A prototype differential lock safety system for motor graders, built by team RoboRex. An ESP32 monitors the steering angle, cancels the diff-lock during unsafe operation, records the data to a microSD card, and syncs it to web and Android apps.",
      features: [
        "Automatic diff-lock cancellation when the steering angle leaves the safe range.",
        "Buzzer and LCD warnings for improper operation.",
        "Data logging to a microSD card with NTP timestamps.",
        "Real-time telemetry over WebSocket, including error start and end times.",
      ],
      outcome: "3rd Place at the 2024 United Tractors Hackathon.",
      githubUrl: "https://github.com/AndikaFebriyansyah/Hackathon-United-Tractors",
    },
  },
  {
    id: "sumo-unisma",
    status: "COMPETITION",
    statusColor: "#ff0b0b",
    year: "2024",
    org: "UNISMA",
    title: ["Sumo Robot Indonesian", "Robotics Competition"],
    summary: "Developed ESP32 firmware to control a robot via PlayStation 3 controller.",
    banner: asset("images/projects/unisma/unisma-bg.webp"),
    gallery: {
      aspect: "1 / 1",
      back: {
        src: asset("images/projects/unisma/unisma-design.webp"),

        top: "-3%",
        left: "-5%",
        width: "78%",
        ratio: "300 / 200",
        z: 0,
      },
      front: {
        src: asset("images/projects/unisma/unisma-team.webp"),

        top: "42%",
        left: "50%",
        width: "55%",
        ratio: "420 / 450",
        z: 1,
      },
    },
    detail: {
      title: "Sumo Robot Indonesian Robotics Competition",
      responsibilities: "Embedded Dev",
      techStack: [
        "ESP32",
        "PS3 Controller",
        "BTS7960",
        "Worm Gear Motor",
        "Bluetooth",
        "Arduino IDE",
      ],
      period: "June 2024 - August 2024",
      overview:
        "A sumo robot controlled with a PS3 controller over Bluetooth. An ESP32 reads the analog stick and drives worm gear motors through BTS7960 drivers. The controller replaced Wi-Fi control, which had proven unstable and laggy.",
      features: [
        "Proportional driving and steering with the left analog stick.",
        "Three speed levels (PWM 90, 180, 255) on the shoulder buttons.",
        "Motors stop automatically when the controller disconnects.",
        "Controller paired to the ESP32 by Bluetooth address.",
      ],
      outcome: "Participant at the 2024 Indonesian Robotics Competition (UNISMA).",
      githubUrl: "https://github.com/AndikaFebriyansyah/Sumo-Robot-UNISMA",
    },
  },
  {
    id: "sumo-prsi",
    status: "COMPETITION",
    statusColor: "#ff0b0b",
    year: "2024",
    org: "PRSI",
    title: ["Sumo Robot Indonesian", "Robotics Tournament"],
    summary: "Developed ESP32 firmware to control a robot via Android App using MIT App Inventor.",
    banner: asset("images/projects/prsi/prsi-bg.webp"),
    gallery: {
      aspect: "1 / 1",
      back: {
        src: asset("images/projects/prsi/prsi-team.webp"),

        top: "-2%",
        left: "-5%",
        width: "85%",
        ratio: "300 / 200",
        z: 1,
      },
      front: {
        src: asset("images/projects/prsi/prsi-design.webp"),

        top: "50%",
        left: "55%",
        width: "50%",
        ratio: "393 / 412",
        z: 0,
      },
    },
    detail: {
      title: "Sumo Robot Indonesian Robotics Tournament",
      responsibilities: "Embedded Dev and IoT Dev",
      techStack: [
        "ESP32",
        "BTS7960",
        "Worm Gear Motor",
        "Wi-Fi",
        "Arduino IDE",
        "MIT App Inventor",
      ],
      period: "March 2024 - May 2024",
      overview:
        "A Wi-Fi controlled sumo robot for the Indonesian Robotics Tournament, An ESP32 receives commands from an Android app and drives the motors through BTS7960 drivers.",
      features: [
        "Android controller built with MIT App Inventor.",
        "Three selectable speed levels (PWM 90, 180, 255).",
        "12 V worm gear motors driven by BTS7960 modules.",
        "Chassis designed as a 3D CAD model.",
      ],
      outcome: "Finalist at the 2024 Indonesian Robotics Tournament (PRSI).",
      githubUrl: "https://github.com/AndikaFebriyansyah/Sumo-Robot-PRSI",
    },
  },
];
