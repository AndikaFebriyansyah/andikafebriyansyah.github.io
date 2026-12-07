import { site } from "../data/links";

export default function Footer() {
  return (
    <footer className="relative z-1 px-6 py-15 text-center">
      <p className="font-display text-3xl tracking-wide text-white">{site.title}</p>
      <p className="text-10px mt-2 text-white">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
