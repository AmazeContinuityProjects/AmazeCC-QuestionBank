import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./back-to-archive.module.css";

export function BackToArchive() {
  return (
    <Link href="/papers" className={styles.link}>
      <ArrowLeft size={20} />
      BACK TO THE ARCHIVE
    </Link>
  );
}
