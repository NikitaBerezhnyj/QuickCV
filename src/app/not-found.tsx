import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./not-found.module.css";

export const metadata = { title: "Page not found | QuickCV", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className={`container ${styles.main}`}>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.text}>
          This address does not exist. Go back to the home page or start a CV.
        </p>
        <div className={styles.actions}>
          <Link href="/generator" className="btn btn-primary btn-lg">
            Create a CV
          </Link>
          <Link href="/" className="btn btn-secondary btn-lg">
            Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
