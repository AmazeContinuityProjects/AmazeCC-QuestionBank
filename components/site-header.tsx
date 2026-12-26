"use client";
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { HeaderCTAButton, IconButton } from "@/components/buttons";
import { classNames } from "@/lib/class-names";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <span className={styles.brandMark}>A</span>

        <span>
          AMAZE<span className={styles.brandLight}> / QBANK</span>
          <small>VIT CHENNAI · STUDENT ARCHIVE</small>
        </span>
      </Link>

      <nav className={classNames(styles.navLinks, open && styles.navOpen)}>
        <Link href="/#library" onClick={() => setOpen(false)}>
          Explore papers
        </Link>

        <Link href="/admin" onClick={() => setOpen(false)}>
          Moderation demo
        </Link>
      </nav>

      <div className={styles.actions}>
        <ThemeToggle />

        <IconButton
          className={styles.menuButton}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <Menu size={20} />
        </IconButton>
      </div>
    </header>
  );
}