import { site } from "../data/links";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <Reveal as="footer" className="relative z-1 px-6 py-15 text-center">
      <p className="font-display text-3xl tracking-wide text-white">{site.title}</p>
      <p className="mt-2 text-sm text-white">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </Reveal>
  );
}
