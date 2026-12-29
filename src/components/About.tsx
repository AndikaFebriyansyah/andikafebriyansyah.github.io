import { useRef, useState } from "react";
import { asset } from "../lib/utils";
import { Reveal, SectionHeading } from "./ui";

export default function About() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggleMotto = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.currentTime = 0;
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  };

  return (
    <section id="about" className="relative z-1 py-10 md:py-20">
      <div className="mx-auto max-w-300 px-8">
        <Reveal
          as="article"
          className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] rounded-[14px] border border-white/20 bg-surface font-body font-bold text-white transition-[opacity,border-color] hover:border-[#004aad]"
        >
          <div className="p-8">
            <SectionHeading text="About Me" size="text-5xl" />
            <div
              aria-hidden="true"
              className="mb-4 h-0.5 rounded-full bg-linear-to-r from-accent to-transparent"
            />
            <div className="mt-5 space-y-3 text-justify font-[Inter,sans-serif] text-lg leading-relaxed font-normal">
              <p>
                Electrical Engineering graduate from UPN “Veteran” Jakarta, with hands-on experience
                in Embedded Systems, IoT, Machine Learning, and Web Development.
              </p>
              <p>
                I work with C++, Python, and JavaScript, using Arduino IDE for firmware development,
                PyTorch and scikit-learn for machine learning, as well as FastAPI, React, and
                Next.js for web development. I also design circuits in Cirkit Designer or EasyEda
                and 3D casings in Fusion 360. I have mentored 90+ students at the Microprocessor
                Laboratory, and I like learning new things and turning ideas into systems that work.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center border-l border-white/20 p-5 text-center">
            <div className="w-44 overflow-hidden rounded-lg">
              <img
                className="block aspect-18/25 w-full object-cover transition-transform duration-300 hover:scale-110"
                src={asset("images/about/about-photo.webp")}
                width={360}
                height={500}
                alt="Formal portrait of Andika Febriyansyah"
                loading="lazy"
              />
            </div>

            <p className="mt-6 text-xl font-extrabold tracking-wide text-accent uppercase">Motto</p>

            <div className="flex items-center justify-center gap-3">
              <blockquote className="max-w-90 text-lg leading-snug font-extrabold">
                “I Fight For A Brighter Tomorrow”
              </blockquote>
              <button
                type="button"
                onClick={toggleMotto}
                aria-label={playing ? "Stop motto audio" : "Play motto audio"}
                aria-pressed={playing}
                className={`cursor-pointer rounded-full p-2 transition-colors hover:text-[#004aad] ${playing ? "text-[#004aad]" : "text-white"}`}
              >
                <svg
                  className="size-8"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 5 6 9H3v6h3l5 4z M15 9a5 5 0 0 1 0 6 M18 6a9 9 0 0 1 0 12" />
                </svg>
              </button>
            </div>

            <audio
              ref={audioRef}
              src={asset("audio/Motto.mp3")}
              preload="none"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
