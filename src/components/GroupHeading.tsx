import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function GroupHeading({ children }: { children: ReactNode }) {
  return (
    <Reveal as="h3" className="mt-16 mb-8 text-4xl font-bold text-white first-of-type:mt-8">
      {children}
    </Reveal>
  );
}
