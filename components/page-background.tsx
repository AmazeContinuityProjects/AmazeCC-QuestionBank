import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import styles from "./page-background.module.css";

type PageBackgroundProps = {
  children: ReactNode;
  variant?: "default" | "inner";
};

export function PageBackground({
  children,
  variant = "default"
}: PageBackgroundProps) {
  return (
    <div className={classNames(styles.shell, variant === "inner" && styles.inner)}>
      {children}
    </div>
  );
}
