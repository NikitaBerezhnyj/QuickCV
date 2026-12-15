import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./home.module.css";

const facts = [
  ["Real text PDF", "Text is selectable and searchable. Email, phone and links are clickable."],
  ["Private", "Everything runs in your browser. Your data is never sent to a server."],
  ["Free, no sign-up", "No account, no watermark, no payment step."],
  ["Latin and Cyrillic", "Fonts are embedded in the file, so both scripts print correctly."]
];

const steps = [
  ["Fill in the form", "Personal details, links, skills, experience, education and languages."],
  ["Check the preview", "The preview is the same document that you download, on A4."],
  ["Download the PDF", "Pick one of three templates and save the file."]
];

const templates = ["Classic", "Modern", "Minimal"];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroText}>
              <h1 className={styles.title}>A one-page CV, as a real PDF</h1>
              <p className={styles.lead}>
                Fill in a form and download an A4 CV with selectable text and working links. It is
                free, needs no sign-up, and your data stays in this browser.
              </p>
              <Link href="/generator" className="btn btn-primary btn-lg">
                Create a CV
              </Link>
            </div>

            <div className={styles.sheet} role="img" aria-label="Sample CV layout">
              <p className={styles.sheetName}>Ivan Petrenko</p>
              <p className={styles.sheetRole}>Frontend developer</p>
              <p className={styles.sheetMeta}>ivan@example.com · +380 50 123 45 67 · Kyiv</p>
              <hr className={styles.sheetRule} />
              <p className={styles.sheetHead}>Experience</p>
              <p className={styles.sheetLine}>
                <strong>Developer, Acme</strong> · 2021 – now
              </p>
              <p className={styles.sheetText}>
                Built the checkout flow and a shared component library.
              </p>
              <p className={styles.sheetLine}>
                <strong>Розробник, Приклад</strong> · 2019 – 2021
              </p>
              <p className={styles.sheetText}>Підтримка вебзастосунку та написання тестів.</p>
              <p className={styles.sheetHead}>Skills</p>
              <p className={styles.sheetText}>TypeScript, React, Node.js, PostgreSQL</p>
            </div>
          </div>
        </section>

        <section
          className={`${styles.section} ${styles.sectionRaised}`}
          aria-labelledby="facts-title"
        >
          <div className={`container ${styles.sectionLayout}`}>
            <h2 id="facts-title" className={styles.heading}>
              What you get
            </h2>
            <ul className={styles.facts}>
              {facts.map(([name, text]) => (
                <li key={name}>
                  <h3 className={styles.factTitle}>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="how-title">
          <div className={`container ${styles.sectionLayout}`}>
            <h2 id="how-title" className={styles.heading}>
              How it works
            </h2>
            <div>
              <ol className={styles.steps}>
                {steps.map(([name, text], i) => (
                  <li key={name}>
                    <span className={styles.stepNumber}>{i + 1}</span>
                    <h3 className={styles.factTitle}>{name}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
              <p className={styles.templates}>Templates: {templates.join(", ")}.</p>
            </div>
          </div>
        </section>

        <section className={styles.closing}>
          <div className={`container ${styles.closingInner}`}>
            <h2 className={styles.heading}>Start with your details</h2>
            <Link href="/generator" className={`btn btn-lg ${styles.closingButton}`}>
              Create a CV
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
