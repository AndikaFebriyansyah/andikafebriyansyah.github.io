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
  className = "",
  style,
  delay,
  children,
}: RevealProps) {
  const { ref, state } = useInView<HTMLElement>();
  const mergedStyle = delay ? ({ ...style, "--reveal-delay": delay } as CSSProperties) : style;

  return (
    <Tag
      ref={ref}
      data-reveal={state}
      style={mergedStyle}
      className={`transition-opacity delay-(--reveal-delay,0s) duration-600 ease-in-out data-[reveal=hidden]:opacity-0 ${className}`}
    >
      {children}
    </Tag>
  );
}
