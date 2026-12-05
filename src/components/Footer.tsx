import { site } from "../data/links";

export default function Footer() {
  return (
    <footer>
      <p>
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}