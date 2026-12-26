import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <span>AMAZE QBANK</span>
      <span>Built for curious minds at VIT Chennai.</span>
      <span>Student-led archive · AmazeCC</span>
    </footer>
  );
}
