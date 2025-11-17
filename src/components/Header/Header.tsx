import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className="container">
        <nav className={styles.nav}>
          <Link href="/" className={styles.logo}>
            Quick CV
          </Link>
          <div className={styles.navLinks}>
            <Link href="/" className={styles.navLink}>
              Головна
            </Link>
            <Link href="/generator" className="btn btn-primary">
              Створити CV
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
