import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import styles from "./green-board.module.css";

type GreenBoardProps = {
  children: ReactNode;
  className?: string;
};

export function GreenBoard({ children, className }: GreenBoardProps) {
  return (
    <section className={classNames(styles.board, className)}>
      {children}
    </section>
  );
}
