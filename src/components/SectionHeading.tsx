import { useTypewriter } from "../hooks/useTypewriter";
import Reveal from "./Reveal";

interface Props {
  text: string;
  className?: string;
  typewriter?: boolean;
}

function TypewriterHeading({ text, className }: Omit<Props, "typewriter">) {
  const { ref, shown } = useTypewriter<HTMLHeadingElement>(text);
  return (
    <h2 className={className} ref={ref}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">{shown}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </h2>
  );
}

export default function SectionHeading({ text, className, typewriter }: Props) {
  if (typewriter) return <TypewriterHeading text={text} className={className} />;
  return (
    <Reveal as="h2" className={className}>
      {text}
    </Reveal>
  );
}