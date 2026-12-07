import { site } from "../data/links";

export default function Footer() {
  return (
    <footer className="relative z-1 bg-[rgb(38,57,74)] px-6 py-8 text-center text-sm text-muted backdrop-blur-[18px]">
      <p>
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
