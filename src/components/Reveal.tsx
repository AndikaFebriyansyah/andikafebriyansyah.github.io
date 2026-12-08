import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface RevealProps {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export default function Reveal({ as: Tag = "div", className = "", style, children }: RevealProps) {
  const { ref, state } = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      data-reveal={state}
      style={style}
      className={`transition-opacity duration-600 ease-in-out data-[reveal=hidden]:opacity-0 ${className}`}
    >
      {children}
    </Tag>
  );
}
