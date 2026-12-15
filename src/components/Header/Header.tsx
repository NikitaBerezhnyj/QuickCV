"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import icon from "@/app/icon.svg";
import styles from "./Header.module.css";

export default function Header() {
  const isHome = usePathname() === "/";

  return (
    <header className={styles.header}>
      <div className="container">
        <nav className={styles.nav} aria-label="Main">
          <Link href="/" className={styles.logo}>
            <Image src={icon} alt="" priority width={28} height={28} className={styles.logoIcon} />
            QuickCV
          </Link>
          <div className={styles.navLinks}>
            <Link
              href="/"
              className={`${styles.navLink} ${isHome ? styles.navLinkCurrent : ""}`}
              aria-current={isHome ? "page" : undefined}
            >
              Home
            </Link>
            <Link href="/generator" className="btn btn-primary">
              Create a CV
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
