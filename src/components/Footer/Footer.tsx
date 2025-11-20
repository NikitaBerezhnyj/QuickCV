import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <p className={styles.copyright}>© {currentYear} QuickCV. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
