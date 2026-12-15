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

const templates = [
  ["Classic", "Single column in the traditional order."],
  ["Modern", "Two columns: contacts, links and skills in a sidebar."],
  ["Minimal", "Compact and text-led, for the most content per page."]
];

const bars = (pattern: string) =>
  pattern.split(" ").map((kind, i) => <i key={i} className={styles[kind]} />);

const SECTION = "head line line short line line short";
const thumbs: Record<string, React.ReactNode> = {
  Classic: <>{bars(`name short rule ${SECTION} ${SECTION} head line short`)}</>,
  Modern: (
    <>
      <div className={styles.thumbSide}>
        {bars("avatar head line short head line line short head line")}
      </div>
      <div className={styles.thumbMain}>
        {bars(`name short ${SECTION} ${SECTION} head line short`)}
      </div>
    </>
  ),
  Minimal: (
    <>
      <div className={styles.thumbHeader}>
        {bars("name")}
        {bars("avatar")}
      </div>
      {bars(`short head line line line short head line line line short head line line`)}
    </>
  )
};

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
            <ol className={styles.steps}>
              {steps.map(([name, text], i) => (
                <li key={name}>
                  <span className={styles.stepNumber}>{i + 1}</span>
                  <h3 className={styles.factTitle}>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="start-title">
          <div className={`container ${styles.closingInner}`}>
            <h2 id="start-title" className={styles.heading}>
              Pick a template and start
            </h2>
            <ul className={styles.templateList}>
              {templates.map(([name, text]) => (
                <li key={name}>
                  <div
                    className={
                      name === "Modern" ? `${styles.thumb} ${styles.thumbModern}` : styles.thumb
                    }
                    role="img"
                    aria-label={`${name} template layout`}
                  >
                    {thumbs[name]}
                  </div>
                  <h3 className={styles.factTitle}>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <Link href="/generator" className="btn btn-primary btn-lg">
              Create a CV
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
