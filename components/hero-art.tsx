import { Sparkles } from "lucide-react";
import styles from "./hero-art.module.css";

export function HeroArt() {
  return (
    <div className={styles.heroArt}>
      <div className={styles.grid} />

      <div className={styles.stamp}>
        <span>VIT</span>
        <strong>CHENNAI</strong>
        <small>BY AMAZECC</small>
      </div>

      <div className={styles.note}>
        <Sparkles size={15} />
        Community powered
      </div>

      <div className={styles.index}>
        Q
        <br />
        <br />
        B
        <br />
        A
        <br />
        N
        <br />
        K
      </div>
    </div>
  );
}
