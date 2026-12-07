import type { ReactNode } from "react";
import SectionHeading from "./SectionHeading";

interface Props {
  id: string;
  title: string;
  children: ReactNode;
}

/** Pembungkus semua section: jarak, lebar, dan judul yang diketik. */
export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="relative z-1 py-25">
      <div className="mx-auto max-w-300 px-6">
        <SectionHeading text={title} />
        {children}
      </div>
    </section>
  );
}
