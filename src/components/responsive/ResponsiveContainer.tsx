import type { HTMLAttributes } from "react";

export type ContainerSize = "narrow" | "default" | "wide" | "stage" | "full";

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: "max-w-[60rem]",                  // Legal, blog prose, focused forms
  default: "max-w-[var(--container-max)]",  // Scales smoothly 1248px -> 2052px (2K) -> 2478px (4K)
  wide: "max-w-[var(--container-max)]",     // Unified editorial rail
  stage: "max-w-[var(--container-max)]",    // Unified editorial rail
  full: "max-w-full",                       // Full-bleed bands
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
    ? "px-4 mob-lg:px-5 sm:px-6 md:px-7 lg:px-8 xl:px-10"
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
