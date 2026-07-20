import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: React.ElementType;
}

export default function Container({ children, className = "", as: Component = "div" }: ContainerProps) {
  return (
    <Component className={`max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 w-full ${className}`}>
      {children}
    </Component>
  );
}
