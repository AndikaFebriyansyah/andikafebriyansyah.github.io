import type { ReactNode } from "react";
import { site } from "../data/links";
import { useContactForm } from "../hooks/useContactForm";
import { useToast } from "../hooks/useToast";
import { GithubIcon, LinkedinIcon, MailIcon, PinIcon } from "./icons";
import Reveal from "./Reveal";
import Section from "./Section";
import Toast from "./Toast";

interface ContactRow {
  label: string;
  value: string;
  icon: ReactNode;
  href?: string; // tanpa href = bukan link (Lokasi)
}

const rows: ContactRow[] = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: <MailIcon /> },
  { label: "LinkedIn", value: site.linkedinHandle, href: site.linkedin, icon: <LinkedinIcon /> },
  { label: "GitHub", value: site.githubHandle, href: site.github, icon: <GithubIcon /> },
  { label: "Lokasi", value: site.location, icon: <PinIcon /> },
];

interface FormField {
  name: string;
  label: string;
  type?: string;
  multiline?: boolean;
}

const fields: FormField[] = [
  { name: "name", label: "Nama" },
  { name: "email", label: "Email", type: "email" },
  { name: "message", label: "Pesan", multiline: true },
];

const rowStyle =
  "flex items-center gap-4 rounded-xl border border-[rgba(28,245,21,0.3)] bg-surface p-4 transition-colors duration-200";
const iconBox =
  "grid size-11 flex-none place-items-center rounded-[10px] border border-[rgba(50,130,184,0.3)] text-accent";
const inputStyle = (bad: boolean) =>
  `mt-1 block w-full rounded-[10px] border bg-bg p-3 text-white ${bad ? "border-[#e5484d]" : "border-accent"}`;

function InfoRow({ label, value, icon, href }: ContactRow) {
  const content = (
    <>
      <span className={iconBox}>{icon}</span>
      <span>
        <small className="block text-[13px] text-muted">{label}</small>
        {value}
      </span>
    </>
  );
  if (!href) return <div className={rowStyle}>{content}</div>;

  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      className={`${rowStyle} hover:border-accent`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}

export default function Contact() {
  const { message, visible, say } = useToast();
  const { invalid, sending, onSubmit } = useContactForm(say);

  return (
    <Section id="contact" title="Contact">
      <div className="grid grid-cols-2 gap-6">
        <Reveal className="grid content-start gap-4">
          {rows.map((row) => (
            <InfoRow key={row.label} {...row} />
          ))}
        </Reveal>

        <Reveal>
          <div className="rounded-2xl border border-[rgba(0,153,255,0.3)] bg-surface p-8 backdrop-blur-[10px] transition duration-200 hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(50,130,184,0.35)]">
            <form onSubmit={onSubmit} noValidate>
              {fields.map(({ name, label, type, multiline }) => (
                <label key={name} className="mb-4 block text-sm text-muted">
                  {label}
                  {multiline ? (
                    <textarea
                      name={name}
                      rows={4}
                      required
                      className={inputStyle(invalid.has(name))}
                    />
                  ) : (
                    <input
                      name={name}
                      type={type}
                      required
                      className={inputStyle(invalid.has(name))}
                    />
                  )}
                </label>
              ))}
              <button
                type="submit"
                disabled={sending}
                className="inline-block cursor-pointer rounded-xl border-2 border-accent bg-linear-to-r from-bg2 to-accent px-7 py-3 text-base font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(50,130,184,0.6)] disabled:cursor-progress disabled:opacity-60"
              >
                {sending ? "Mengirim..." : "Kirim pesan"}
              </button>
            </form>
          </div>
        </Reveal>
      </div>

      <Toast message={message} visible={visible} />
    </Section>
  );
}
