import { asset } from "../lib/utils";
import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "pick-and-place",
    status: "FREELANCE",
    statusColor: "#ffd310",
    year: "2026",
    org: "POLTEK",
    title: ["Automated Pick and Place Robot"],
    summary:
      "Developed ESP32 firmware to control automated item-picking robot, integrated with website for real-time monitoring.",
    banner: asset("images/projects/automation/automation-bg.webp"),
    gallery: {
      aspect: "1 / 1",
      back: {
        src: asset("images/projects/automation/automation-schematic.webp"),
        top: "5%",
        left: "5%",
        width: "90%",
        ratio: "1580 / 1500",
      },
    },
    detail: {
      title: "Automated Pick and Place Robot",
      responsibilities: "Embedded, IoT, and Web Development; Circuit Design",
      techStack: [
        "ESP32",
        "NEMA 23",
        "TB6600",
        "Relay",
        "Solenoid Valve",
        "Pneumatic Gripper",
        "IR Sensor",
        "Proximity Sensor",
        "Arduino IDE",
        "Cirkit Designer",
      ],
      period: "November 2026 - Present",
      overview:
        "An automated robot that picks items from a moving conveyor and places them on the other side. An ESP32 controls a NEMA 23 stepper arm and a pneumatic gripper, using an infrared sensor to detect incoming items.",
      features: [
        "Automatic homing to 0 degrees with a proximity sensor at startup.",
        "Timed gripping after item detection, followed by a 180-degree transfer.",
        "Non-blocking control, so sensors and buttons stay responsive while the arm moves.",
        "Stop button that finishes the current cycle before stopping.",
        "Hardware emergency stop that cuts actuator power independently of the program.",
      ],
      outcome:
        "In progress. The wiring design, circuit simulation, component tests, and full system code are complete. Website integration is the next step.",
      githubUrl: "https://github.com/AndikaFebriyansyah/Pick-and-Place-Robot",
    },
  },

  {
    id: "snn-upnvj",
    status: "UNDERGRADUATE THESIS",
    statusColor: "#26ff0a",
    year: "2026",
    org: "UPNVJ",
    title: [
      "OPTIMIZATION OF FINGERPRINT RECOGNITION SYSTEM PERFORMANCE ON OPTICAL FINGERPRINT SENSOR USING SIAMESE NEURAL NETWORK (SNN)",
    ],
    titleSize: "2rem",
    summary:
      "Developed and implemented a fingerprint recognition system using Siamese Neural Networks.",
    banner: asset("images/projects/skripsi/skripsi-bg.webp"),
    gallery: {
      aspect: "1 / 1",
      back: {
        src: asset("images/projects/skripsi/skripsi-dashboard.webp"),
        top: "-3%",
        left: "-5%",
        width: "90%",
        ratio: "450 / 250",
        z: 0,
      },
      front: {
        src: asset("images/projects/skripsi/skripsi-hardware.webp"),
        top: "45%",
        left: "45%",
        width: "60%",
        ratio: "300 / 300",
        z: 1,
      },
    },
    detail: {
      title:
        "Optimization of Fingerprint Recognition System Performance on Optical Fingerprint Sensor Using Siamese Neural Network (SNN)",
      responsibilities: "AI, Embedded, and Web Development; Circuit and 3D Design",
      techStack: [
        "Siamese Neural Network",
        "PyTorch",
        "PySerial",
        "Google Colab",
        "Kaggle",
        "ESP32",
        "AS608",
        "Arduino IDE",
        "Next.js",
        "REST API",
        "SQLite",
        "VS Code",
        "Cirkit Designer",
        "Fusion 360",
      ],
      period: "September 2025 - July 2026",
      problem:
        "The AS608 optical fingerprint sensor performs poorly on dry, wet, and oily fingers because its internal matching algorithm relies heavily on clear ridge patterns, so registered users are often rejected.",
      approach:
        "I designed the circuit and 3D casing, developed ESP32 firmware to send fingerprint images to a laptop via USB, and developed a local web dashboard. I also developed an AI model using a Siamese Neural Network (SNN) to match fingerprints and identify users.",
      outcome:
        "In tests with 10 participants and four finger conditions, the SNN model improved average accuracy from 66.25% to 87.5%. It also reduced the rejection of registered users from 67.5% to 25%, while no wrong person was accepted.",
      githubUrl: "https://github.com/AndikaFebriyansyah/Undergraduate-Thesis",
    },
  },

  {
    id: "attendance-pushansiber",
    status: "INTERNSHIP",
    statusColor: "#ffd310",
    year: "2025",
    org: "PUSHANSIBER",
    orgSize: "3rem",
    title: ["IoT-Based Fingerprint Attendance System with Real-Time Monitoring"],
    summary:
      "Developed an IoT-based attendance system that features fingerprint verification and Google Workspace integration.",
    banner: asset("images/projects/attendance/attendance-bg.webp"),
    gallery: {
      aspect: "1 / 1",
      back: {
        src: asset("images/projects/attendance/attendance-presentation.webp"),
        top: "-5%",
        left: "-5%",
        width: "75%",
        ratio: "275 / 250",
        z: 1,
      },
      front: {
        src: asset("images/projects/attendance/attendance-design.webp"),
        top: "58%",
        left: "45%",
        width: "60%",
        ratio: "350 / 300",
        z: 0,
      },
    },
    detail: {
      title: "IoT-Based Fingerprint Attendance System with Real-Time Monitoring",
      responsibilities: "Embedded and IoT Development; Circuit Design.",
      techStack: [
        "ESP32",
        "AS608",
        "DS3231",
        "OLED",
        "Wi-Fi",
        "Arduino IDE",
        "Google Apps Script",
        "Google Workspace",
      ],
      period: "July 2025 - September 2025",
      problem:
        "Visitors at the Cyber Defense Center (Pushansiber) building signed a paper guestbook at the guard post. Entries could be skipped, falsified, or lost, which made identity verification and real-time monitoring difficult.",
      approach:
        "In a team of two, I designed the circuit schematic, developed the ESP32 firmware, and integrated the ESP32 with Google Sheets through Google Apps Script. Visitors register through a Google Form opened by QR code and enroll their fingerprint on the AS608 sensor. The device then logs check-in and check-out to the spreadsheet, with feedback from LED, a buzzer, and an OLED screen.",
      outcome:
        "Delivered a working prototype and demonstrated it to internship mentor. In functional testing, all 5 sample fingerprints were enrolled and recognized.",
      githubUrl: "https://github.com/AndikaFebriyansyah/Fingerprint-Attendance-System",
    },
  },

  {
    id: "safe-security",
    status: "RESEARCH",
    statusColor: "#26ff0a",
    year: "2025",
    org: "UPNVJ",
    title: ["IoT-Based Safe", "Security System with", "Fingerprint Verification"],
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
      responsibilities: "Embedded and IoT Development; Circuit Design.",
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
        "In a team of three, I led the project, designed the circuit schematic, developed the ESP32 firmware, and integrated a Telegram bot for user enrollment and real-time notifications. The safe combines AS608 fingerprint verification, ultrasonic item detection, an infrared door sensor, and a servo lock.",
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
      responsibilities: "Embedded and IoT Development.",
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

        top: "-2%",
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
      responsibilities: "Embedded and IoT Development.",
      techStack: [
        "ESP32",
        "Angle Sensor",
        "LCD I2C",
        "MicroSD",
        "Relay",
        "Solenoid",
        "Wi-Fi",
        "WebSocket",
        "Arduino IDE",
      ],
      period: "September 2024 - November 2024",
      overview:
        "A prototype differential lock safety system for motor graders. An ESP32 monitors the steering angle, cancels the diff-lock during unsafe operation, records the data to a microSD card, and syncs it to Android apps.",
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
      responsibilities: "Embedded Development.",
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
        "Controller paired to the ESP32 by Bluetooth address",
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
      responsibilities: "Embedded and IoT Development.",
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
