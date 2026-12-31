import { useState } from "react";
import { certifications } from "../data/certifications";
import { site } from "../data/links";
import type { Certification } from "../types";
import { CloseIcon } from "./icons";
import { GroupHeading, Modal, Reveal, Section } from "./ui";

const isPortrait = (c: Certification) => c.height > c.width;
const certificates = certifications.filter((c) => c.kind === "certificate");
const badges = certifications.filter((c) => c.kind === "badge");
const wide = certificates.filter((c) => !isPortrait(c));
const tall = certificates.filter(isPortrait);
const frameBase =
  "group relative block cursor-pointer overflow-hidden ring-1 ring-white/15 transition duration-200 hover:scale-105 hover:ring-2 focus-visible:scale-105 focus-visible:ring-2";
const frameClass = {
  badge: `${frameBase} rounded-xl`,
  certificate: `${frameBase} w-full rounded-md`,
};
const tones = {
  orange: {
    ring: "hover:ring-accent focus-visible:ring-accent",
    label: "bg-[#c2410c]",
  },
  gold: {
    ring: "hover:ring-[#d4af37] focus-visible:ring-[#d4af37]",
    label: "bg-[#a16207]",
  },
};

function HoverLabel({ text, className }: { text: string; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 translate-y-full px-3 py-2 text-center text-xs leading-snug font-semibold text-white opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 ${className}`}
    >
      {text}
    </span>
  );
}
/** Ada url: buka tab baru (mis. Credly). Tanpa url: sertifikat membuka popup. */
function CertificationImage({
  cert,
  onOpen,
}: {
  cert: Certification;
  onOpen: (cert: Certification) => void;
}) {
  const isBadge = cert.kind === "badge";
  const tone = tones[cert.award ? "gold" : "orange"];
  const frame = `${frameClass[cert.kind]} ${tone.ring}`;

  const image = (
    <img
      src={cert.image}
      alt={cert.title}
      width={cert.width}
      height={cert.height}
      loading="lazy"
      className={isBadge ? "h-36 w-auto max-md:h-28 xl:h-44" : "h-auto w-full"}
    />
  );
  const label = <HoverLabel text={cert.label ?? cert.title} className={tone.label} />;

  if (cert.url) {
    return (
      <a href={cert.url} target="_blank" rel="noopener noreferrer" className={frame}>
        {image}
        {label}
      </a>
    );
  }
  if (isBadge) return image;

  return (
    <button type="button" onClick={() => onOpen(cert)} aria-haspopup="dialog" className={frame}>
      {image}
      {label}
    </button>
  );
}

/** Popup gambar sertifikat: latar transparan, tombol close di samping kanan atas gambar. */
function CertificateModal({ cert, onClose }: { cert: Certification | null; onClose: () => void }) {
  return (
    <Modal
      open={cert !== null}
      onClose={onClose}
      label={cert?.title ?? "Certificate"}
      className="max-h-none w-fit max-w-none overflow-visible border-0 bg-transparent p-0 text-white backdrop:bg-black/80"
    >
      {(close) =>
        cert && (
          <div className="relative">
            <img
              src={cert.image}
              alt={cert.title}
              width={cert.width}
              height={cert.height}
              className={`mx-auto block h-auto max-h-[80vh] w-auto max-w-[calc(100vw-7rem)] rounded-md max-md:max-w-[calc(100vw-1rem)] ${
                isPortrait(cert) ? "lg:max-h-[85vh]" : ""
              }`}
            />
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-0 left-full ml-3 grid size-10 cursor-pointer place-items-center rounded-full bg-black/60 text-white ring-1 ring-white/25 transition-colors duration-200 hover:bg-[#12203a] focus-visible:bg-[#12203a] active:bg-[#12203a] in-data-closing:bg-[#12203a] max-md:top-auto max-md:right-0 max-md:bottom-full max-md:left-auto max-md:mb-3 max-md:ml-0"
            >
              <CloseIcon />
            </button>
            {/* w-0 + min-w-full: teks panjang tidak melebarkan popup melebihi gambar */}
            <p className="mt-4 w-0 min-w-full text-center text-sm font-semibold">{cert.title}</p>
          </div>
        )
      }
    </Modal>
  );
}

export default function Certifications() {
  const [selected, setSelected] = useState<Certification | null>(null);

  return (
    <Section id="certifications" title="Certifications">
      <GroupHeading>List my Awards and Certifications</GroupHeading>

      <div className="mt-10 grid items-stretch gap-6 max-md:gap-3 md:grid-cols-4">
        <Reveal className="grid content-between gap-x-6 gap-y-10 max-md:grid-cols-2 max-md:items-center max-md:gap-3 md:col-span-3 md:grid-cols-3 max-md:[&>*:nth-child(1)]:order-3 max-md:[&>*:nth-child(2)]:order-1 max-md:[&>*:nth-child(3)]:order-2 max-md:[&>*:nth-child(4)]:order-4 max-md:[&>*:nth-child(5)]:order-5 max-md:[&>*:nth-child(6)]:order-6">
          {wide.slice(0, 3).map((cert) => (
            <CertificationImage key={cert.title} cert={cert} onOpen={setSelected} />
          ))}
          {badges.map((cert) => (
            <div key={cert.title} className="flex items-center justify-center">
              <CertificationImage cert={cert} onOpen={setSelected} />
            </div>
          ))}
          {wide.slice(3).map((cert) => (
            <CertificationImage key={cert.title} cert={cert} onOpen={setSelected} />
          ))}
        </Reveal>

        {/* Kolom 4: sertifikat portrait, membentang di dua baris */}
        {tall.length > 0 && (
          <Reveal className="flex flex-col gap-6 max-md:mx-auto max-md:w-3/5 md:justify-center">
            {tall.map((cert) => (
              <CertificationImage key={cert.title} cert={cert} onOpen={setSelected} />
            ))}
          </Reveal>
        )}
      </div>

      <Reveal as="p" className="mt-16 text-center text-sm tracking-widest text-white uppercase">
        To view all of my certifications, please visit my{" "}
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-link hover:underline focus-visible:underline"
        >
          LinkedIn
        </a>{" "}
        profile
      </Reveal>

      <CertificateModal cert={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
