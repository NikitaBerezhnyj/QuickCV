import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <p className={styles.copyright}>© {currentYear} QuickCV. Всі права захищені.</p>
          <div className={styles.links}>
            <a href="#" className={styles.link}>
              Про проект
            </a>
            <a href="#" className={styles.link}>
              Контакти
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
