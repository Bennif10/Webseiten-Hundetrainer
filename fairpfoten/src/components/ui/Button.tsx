/*
 * From Uiverse.io by augustin_4687 - https://uiverse.io/augustin_4687/modern-husky-6
 * MIT License, Copyright (c) augustin_4687 (Augustin Hiebel)
 */
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** primary = Senfgelb (Termin anfragen, Absenden) · secondary = Grau (Seitennavigation, Nebenaktionen) */
type Variant = "primary" | "secondary";
type Size = "md" | "lg" | "icon";

interface StyleProps {
  variant?: Variant;
  size?: Size;
  className?: string;
}

/** Die Stile stehen als `.dot-button` in globals.css. */
function buttonClasses({ variant = "primary", size = "md", className }: StyleProps) {
  return cn(
    "dot-button",
    variant === "secondary" && "dot-button--grey",
    size === "lg" && "dot-button--lg",
    size === "icon" && "dot-button--icon",
    className,
  );
}

function Face({ children }: { children: ReactNode }) {
  return (
    <span className="dot-button__face">
      <span className="dot-button__label">{children}</span>
    </span>
  );
}

/** Link innerhalb der Website */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "className"> & StyleProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      <Face>{children}</Face>
    </Link>
  );
}

/** Link nach außen, z. B. mailto: */
export function ButtonAnchor({ variant, size, className, children, ...props }: ComponentProps<"a"> & StyleProps) {
  return (
    <a className={buttonClasses({ variant, size, className })} {...props}>
      <Face>{children}</Face>
    </a>
  );
}

/** Aufklapp-Knopf für <details> */
export function ButtonSummary({
  variant,
  size,
  className,
  children,
  ...props
}: ComponentProps<"summary"> & StyleProps) {
  return (
    <summary
      className={buttonClasses({
        variant,
        size,
        className: cn("list-none [&::-webkit-details-marker]:hidden", className),
      })}
      {...props}
    >
      <Face>{children}</Face>
    </summary>
  );
}

export function Button({
  variant,
  size,
  className,
  children,
  type = "button",
  ...props
}: ComponentProps<"button"> & StyleProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      <Face>{children}</Face>
    </button>
  );
}
