import styles from "./Background.module.css";

export default function Background() {
  return (
    <div className={styles["background-container"]} aria-hidden="true">
      <div className={styles.bgcoloring} />
      <div className={styles.background} />
    </div>
  );
}