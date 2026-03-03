import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export const Section = ({ children, className, id }: SectionProps) => (
  <section id={id} className={cn("py-12 md:py-16 lg:py-20", className)}>
    <div className="mx-auto max-w-content px-4 md:px-6 lg:px-8">{children}</div>
  </section>
);

export const SectionHeader = ({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) => (
  <div className={cn("mb-12 max-w-text", className)}>
    <h2 className="text-h2 text-text">{title}</h2>
    {subtitle && <p className="mt-4 text-body-lg text-text-muted">{subtitle}</p>}
  </div>
);
