"use client";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { IconButton } from "@/components/buttons";
import { classNames } from "@/lib/class-names";
import styles from "./site-header.module.css";

type SiteHeaderProps = {
  /** landing: logo only. public: app navigation. admin: no public navigation. */
  variant?: "landing" | "public" | "admin";
};

export function SiteHeader({ variant = "public" }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <Link href={variant === "admin" ? "/admin" : "/"} className={styles.brand}>
        <span className={styles.brandMark}>A</span>

        <span>
          AMAZE<span className={styles.brandLight}> / QBANK</span>
          <small>VIT CHENNAI · STUDENT ARCHIVE</small>
        </span>
      </Link>

      {variant === "public" && (
        <nav className={classNames(styles.navLinks, open && styles.navOpen)}>
          <Link href="/papers" onClick={() => setOpen(false)}>
            Explore papers
          </Link>

          <Link href="/submit" onClick={() => setOpen(false)}>
            Contribute a paper
          </Link>
        </nav>
      )}

      {variant !== "landing" && (
        <div className={styles.actions}>
          <ThemeToggle />

          {variant === "public" && (
            <IconButton
              className={styles.menuButton}
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation"
              aria-expanded={open}
            >
              <Menu size={20} />
            </IconButton>
          )}
        </div>
      )}
    </header>
  );
}
