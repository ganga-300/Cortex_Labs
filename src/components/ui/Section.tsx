import { ReactNode } from "react";
import Container from "./Container";

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  label?: string;
  children: ReactNode;
  /** If true, removes the Container wrapper to allow full-bleed backgrounds */
  fullWidth?: boolean;
}

/**
 * Updated Section component to support full-bleed layouts.
 */
export default function Section({
  id,
  className = "",
  containerClassName = "",
  label,
  children,
  fullWidth = false,
}: SectionProps) {
  const content = fullWidth ? (
    <div className={containerClassName}>{children}</div>
  ) : (
    <Container className={containerClassName}>{children}</Container>
  );

  return (
    <section
      id={id}
      className={`section-py ${className}`}
      aria-label={label}
    >
      {content}
    </section>
  );
}
