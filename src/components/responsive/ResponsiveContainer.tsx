import type { HTMLAttributes } from "react";

export type ContainerSize = "narrow" | "default" | "wide" | "stage" | "full";

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: "max-w-[56rem]",   // Legal, blog prose, focused forms
  default: "max-w-[80rem]",  // Primary SaaS sections (1280px @16px, 1600px @20px 4K)
  wide: "max-w-[86rem]",     // Pricing / Bento / Feature Studios
  stage: "max-w-[92rem]",    // Full-presence Hero & Showcase stages
  full: "max-w-full",        // Full-bleed bands
};

export interface ResponsiveContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  padded?: boolean;
}

export function ResponsiveContainer({
  size = "default",
  padded = true,
  className = "",
  children,
  ...props
}: ResponsiveContainerProps) {
  const paddingClass = padded
    ? "px-4 mob-lg:px-5 sm:px-6 md:px-7 lg:px-8 xl:px-10 fhd:px-12"
    : "";

  return (
    <div
      className={`mx-auto w-full ${SIZE_CLASSES[size]} ${paddingClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
