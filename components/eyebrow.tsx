import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import styles from "./eyebrow.module.css";

export function Eyebrow({
  children,
  dot = false,
  tone = "default"
}: {
  children: ReactNode;
  dot?: boolean;
  tone?: "default" | "section";
}) {
  return (
    <div className={classNames(styles.eyebrow, tone === "section" && styles.section)}>
      {dot && <span className={styles.dot} />}
      {children}
    </div>
  );
}
