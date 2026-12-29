import { asset } from "../lib/utils";

export const about = {
  title: "About Me",
  paragraphs: [
    "Electrical Engineering graduate from UPN “Veteran” Jakarta, with hands-on experience in Embedded Systems, IoT, Machine Learning, and Web Development.",
    "I work with C++, Python, and JavaScript, using Arduino IDE for firmware development, PyTorch and scikit-learn for machine learning, as well as FastAPI, React, and Next.js for web development. I also design circuits in Cirkit Designer or EasyEDA and 3D casings in Fusion 360. I have mentored 90+ students at the Microprocessor-based Systems Practicum, and I like learning new things and turning ideas into systems actually work.",
  ],
  photo: {
    src: asset("images/about/about-photo.webp"),
  },
  motto: {
    label: "Motto",
    text: "I Fight For A Brighter Tomorrow",
    audio: asset("audio/Motto.mp3"),
  },
};
