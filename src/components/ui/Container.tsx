import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: React.ElementType;
}

/**
 * Centered container with generous side margins to ensure content "breathes".
 */
export default function Container({ children, className = "", as: Component = "div" }: ContainerProps) {
  return (
    <Component 
      className={`max-w-[1140px] mx-auto px-10 md:px-20 lg:px-32 w-full ${className}`}
    >
      {children}
    </Component>
  );
}
