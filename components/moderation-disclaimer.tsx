import styles from "./moderation-disclaimer.module.css";

export function ModerationDisclaimer() {
  return (
    <p className={styles.disclaimer}>
      DEMO INTERACTION: approve/reject changes exist only in this
      browser session. The real review queue, permissions and
      audit trail will be supplied by your backend.
    </p>
  );
}
