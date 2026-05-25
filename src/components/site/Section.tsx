import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  description,
  children,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <section className={cn("py-20 md:py-28", className)}>
      <div className="container-x">
        {(eyebrow || title || description) && (
          <div className={cn("mb-12 max-w-2xl", align === "center" && "mx-auto text-center")}>
            {eyebrow && (
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-wine">
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="font-display text-3xl font-semibold text-foreground md:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-border bg-wine-soft/40">
      <div className="container-x py-20 md:py-28">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-wine">{eyebrow}</div>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-wine-deep md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}
