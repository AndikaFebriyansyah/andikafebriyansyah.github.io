import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface RevealProps {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** Jeda sebelum fade, mis. "0.2s" */
  delay?: string;
  children: ReactNode;
}

export default function Reveal({
  as: Tag = "div",
  className,
  style,
  delay,
  children,
}: RevealProps) {
  const { ref, fadeClass } = useInView<HTMLElement>();
  const mergedStyle = delay
    ? ({ ...style, "--reveal-delay": delay } as CSSProperties)
    : style;

  return (
    <Tag
      ref={ref}
      className={["reveal", fadeClass, className].filter(Boolean).join(" ")}
      style={mergedStyle}
    >
      {children}
    </Tag>
  );
}