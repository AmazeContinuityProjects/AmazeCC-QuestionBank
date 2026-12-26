"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { IconButton } from "@/components/buttons";
import styles from "./theme-toggle.module.css";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <IconButton
      className={styles.themeButton}
      onClick={toggleTheme}
      aria-label="Toggle colour theme"
    >
      {theme === "light" ? (
        <Moon size={17} />
      ) : (
        <Sun size={17} />
      )}
    </IconButton>
  );
}