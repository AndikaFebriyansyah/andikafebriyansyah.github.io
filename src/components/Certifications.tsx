import { certifications } from "../data/skills";
import GroupHeading from "./GroupHeading";
import Reveal from "./Reveal";

export default function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <>
      <GroupHeading>Certifications</GroupHeading>
      <div className="grid grid-cols-2 gap-6">
        {certifications.map((cert) => (
          <Reveal
            as="article"
            key={cert.title}
            className="rounded-[14px] border border-line bg-card p-7 backdrop-blur-[10px]"
          >
            <h4 className="mb-[0.4rem] text-[1.3rem] font-semibold text-white">{cert.title}</h4>
            <p className="mb-4 text-[0.95rem] text-[#cfd9e8]">
              {cert.issuer} — {cert.year}
            </p>
            <a
              className="font-semibold text-accent hover:underline focus-visible:underline"
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View certificate
            </a>
          </Reveal>
        ))}
      </div>
    </>
  );
}
