import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./home.module.css";

const features = [
  [
    "Selectable, searchable text",
    "Every word can be selected, searched and copied, because the PDF holds text, not pixels."
  ],
  [
    "Working links",
    "Email, phone and your LinkedIn, GitHub or portfolio links are clickable in the file."
  ],
  [
    "Latin and Cyrillic",
    "Fonts are embedded in the PDF, so English, Ukrainian and other Cyrillic text prints correctly on any device."
  ],
  [
    "Private and free",
    "Your data is stored only in this browser. There is no account, no server, no analytics and no watermark."
  ]
];

const steps = [
  [
    "Fill in the form",
    "Add personal details, links, skills, experience, projects, education, certificates and languages. Reorder entries with the arrows."
  ],
  [
    "Choose a template",
    "Pick Classic, Modern or Minimal and switch at any time. The preview updates as you type."
  ],
  [
    "Download the PDF",
    "Save the A4 file. Your name becomes the file name, for example Ivan_Petrenko_CV.pdf."
  ]
];

const templates = [
  ["Classic", "Single column in the traditional order."],
  ["Modern", "Two columns: contacts, links and skills in a sidebar."],
  ["Minimal", "Compact and text-led, for the most content per page."]
];

const faq = [
  ["Is QuickCV really free?", "Yes. There is no account, no watermark and no payment step."],
  [
    "Where is my data stored?",
    "Only in your browser's local storage. Your details and photo never leave your device, because QuickCV has no backend. Clearing the site data removes them."
  ],
  [
    "Can recruiters' software read the PDF?",
    "The PDF contains real text, so tools that extract text can read it. No builder can promise how every applicant tracking system behaves, so use standard section names and, if unsure, the single-column Classic template."
  ],
  [
    "Can I write my CV in Ukrainian?",
    "Yes. Latin and Cyrillic are both supported and the fonts are embedded in the PDF. The site interface itself is in English."
  ],
  [
    "How long should a CV be?",
    "Recruiters commonly recommend one page, so QuickCV shows a reminder when your CV runs longer. It is advice only; you can still download the PDF."
  ],
  [
    "Can I edit my CV later?",
    "Yes. Your entries are saved in this browser as you type, so you can come back, change them, reorder entries or switch the template."
  ]
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text }
  }))
};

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
          aria-labelledby="features-title"
        >
          <div className={`container ${styles.sectionLayout}`}>
            <div className={styles.intro}>
              <h2 id="features-title" className={styles.heading}>
                A CV PDF made of real text
              </h2>
              <p>
                Many online CV builders export a screenshot of the page. The file looks right, but
                you cannot select the text, search it or click a link, and automated screening tools
                may not be able to read it. QuickCV builds the PDF from text, so it stays an
                ordinary document.
              </p>
            </div>
            <ul className={styles.facts}>
              {features.map(([name, text]) => (
                <li key={name}>
                  <h3 className={styles.factTitle}>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="templates-title">
          <div className="container">
            <div className={styles.intro}>
              <h2 id="templates-title" className={styles.heading}>
                Three templates, one form
              </h2>
              <p>Switch between them at any time; your content stays the same.</p>
            </div>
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
          </div>
        </section>

        <section
          className={`${styles.section} ${styles.sectionRaised}`}
          aria-labelledby="how-title"
        >
          <div className="container">
            <div className={styles.intro}>
              <h2 id="how-title" className={styles.heading}>
                From form to PDF in three steps
              </h2>
              <p>No sign-up and nothing to install. Start typing and the preview follows.</p>
            </div>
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

        <section className={styles.section} aria-labelledby="faq-title">
          <div className={`container ${styles.sectionLayout}`}>
            <div className={styles.intro}>
              <h2 id="faq-title" className={styles.heading}>
                Questions about QuickCV
              </h2>
            </div>
            <div className={styles.faq}>
              {faq.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="cta-title">
          <div className={`container ${styles.closingInner}`}>
            <h2 id="cta-title" className={styles.heading}>
              Your CV is a few minutes away
            </h2>
            <Link href="/generator" className="btn btn-primary btn-lg">
              Create a CV
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
