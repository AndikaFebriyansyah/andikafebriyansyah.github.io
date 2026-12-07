import { useTypewriter } from "../hooks/useTypewriter";

export default function SectionHeading({ text }: { text: string }) {
  const { ref, shown } = useTypewriter<HTMLHeadingElement>(text);

  return (
    <h2
      ref={ref}
      className="mb-4 text-[5rem] leading-[1.1] font-extrabold tracking-[-0.02em] text-accent uppercase"
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
      <span
        aria-hidden="true"
        className="ml-[0.08em] inline-block h-[0.85em] w-[0.06em] animate-typewriter-blink bg-current align-[-0.05em]"
      />
    </h2>
  );
}
