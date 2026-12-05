import { site } from "../data/links";
import { useContactForm } from "../hooks/useContactForm";
import { useToast } from "../hooks/useToast";
import { GithubIcon, LinkedinIcon, MailIcon, PinIcon } from "./icons";
import Reveal from "./Reveal";
import Toast from "./Toast";

const contacts = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: <MailIcon /> },
  { label: "LinkedIn", value: site.linkedinHandle, href: site.linkedin, icon: <LinkedinIcon /> },
  { label: "GitHub", value: site.githubHandle, href: site.github, icon: <GithubIcon /> },
];

export default function Contact() {
  const { message, visible, say } = useToast();
  const { invalid, sending, onSubmit } = useContactForm(say);

  return (
    <section id="contact" className="sec alt">
      <div className="container">
        <Reveal as="h2">Hubungi saya</Reveal>

        <div className="grid two">
          <Reveal className="info">
            {contacts.map(({ label, value, href, icon }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
              >
                <span className="ib">{icon}</span>
                <span>
                  <small>{label}</small>
                  {value}
                </span>
              </a>
            ))}
            <div>
              <span className="ib">
                <PinIcon />
              </span>
              <span>
                <small>Lokasi</small>
                {site.location}
              </span>
            </div>
          </Reveal>

          <Reveal as="div" className="glass card">
            <form onSubmit={onSubmit} noValidate>
              <label>
                Nama
                <input name="name" required className={invalid.has("name") ? "bad" : undefined} />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  className={invalid.has("email") ? "bad" : undefined}
                />
              </label>
              <label>
                Pesan
                <textarea
                  name="message"
                  rows={4}
                  required
                  className={invalid.has("message") ? "bad" : undefined}
                />
              </label>
              <button className="btn contact-submit" type="submit" disabled={sending}>
                {sending ? "Mengirim..." : "Kirim pesan"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>

      <Toast message={message} visible={visible} />
    </section>
  );
}