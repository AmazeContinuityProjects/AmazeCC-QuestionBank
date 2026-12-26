import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import styles from "./buttons.module.css";

type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className"
> & {
  children: ReactNode;
  className?: string;
  wide?: boolean;
};

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  wide?: boolean;
};

export function PrimaryButton({
  children,
  wide,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={classNames(styles.button, styles.primary, wide && styles.wide, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function PrimaryLink({
  href,
  children,
  wide,
  className
}: LinkProps) {
  return (
    <Link
      href={href}
      className={classNames(styles.button, styles.primary, wide && styles.wide, className)}
    >
      {children}
    </Link>
  );
}

export function QuietLink({ href, children, className }: LinkProps) {
  return (
    <Link
      href={href}
      className={classNames(styles.button, styles.quiet, className)}
    >
      {children}
    </Link>
  );
}

export function LightLink({ href, children, className }: LinkProps) {
  return (
    <Link
      href={href}
      className={classNames(styles.button, styles.light, className)}
    >
      {children}
    </Link>
  );
}

export function TextButton({
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={classNames(styles.text, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ClearFiltersButton({
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={classNames(styles.clear, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function FilterTabButton({
  children,
  active,
  className,
  ...props
}: ButtonProps & { active: boolean }) {
  return (
    <button
      className={classNames(styles.filterTab, active && styles.active, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function HeaderCTAButton({
  href,
  children
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={styles.headerCta}>
      {children}
    </Link>
  );
}

export function IconButton({
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}
