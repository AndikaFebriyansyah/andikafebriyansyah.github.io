import { useRef } from "react";
import { focusWords, profile } from "../data/profile";
import { site } from "../data/links";
import { asset } from "../lib/asset";
import { useProfileBlur } from "../hooks/useProfileBlur";
import { useWordLoop } from "../hooks/useWordLoop";

export default function Profile() {
  const sectionRef = useRef<HTMLElement>(null);
  const focusRef = useRef<HTMLParagraphElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  useProfileBlur(sectionRef);
  useWordLoop(focusRef, wordRef, focusWords);

  return (
    <section id="profile" className="profile" ref={sectionRef}>
      <div className="profile-stage">
        <img
          className="profile-photo"
          src={asset("images/hero/hero-photo.webp")}
          width={1920}
          height={1080}
          alt={profile.photoAlt}
          fetchPriority="high"
        />

        <h1 className="profile-name">{profile.name}</h1>

        <h2 className="profile-degree">
          <span className="profile-degree-left">{profile.degreeLeft}</span>
          <span className="profile-degree-right">{profile.degreeRight}</span>
        </h2>

        <p className="profile-focus" data-word={focusWords[0].key} ref={focusRef}>
          <span className="visually-hidden">
            {focusWords.map((w) => w.text).join(", ")}
          </span>
          {/* Isinya diketik oleh useWordLoop */}
          <span className="profile-word" aria-hidden="true" ref={wordRef} />
          <span className="profile-caret" aria-hidden="true" />
        </p>

        <p className="profile-gpa">{profile.gpa}</p>

        <a
          className="profile-cv-link"
          href={site.cv}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View CV (PDF, dibuka di tab baru)"
        >
          View CV
        </a>
      </div>
    </section>
  );
}   