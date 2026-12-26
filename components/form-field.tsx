import type { ReactNode } from "react";
import styles from "./form-field.module.css";

export function FormField({
  label,
  children
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className={styles.label}>
      <span>{label}</span>
      {children}
    </label>
  );
}
