"use client";

import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./home.module.css";
import { Layers, Edit3, Download } from "lucide-react";
import { useRef } from "react";

export default function Home() {
  const howItWorksRef = useRef<HTMLElement | null>(null);

  const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <>
      <Header />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroBackground}>
            <div className={styles.gradientOrb1}></div>
            <div className={styles.gradientOrb2}></div>
            <div className={styles.grid}></div>
          </div>

          <div className="container">
            <div className={styles.heroContent}>
              <div className={styles.badge}>
                <span className={styles.badgeDot}></span>
                Fast · Simple · Free
              </div>

              <h1 className={styles.heroTitle}>
                Create your perfect
                <span className={styles.gradient}> resume</span> in minutes
              </h1>

              <p className={styles.heroDescription}>
                A simple tool for quick CV creation: choose a template, fill in your details, and
                export to PDF. Suitable as a starting point or for preparing a resume quickly.
              </p>

              <div className={styles.heroActions}>
                <Link href="/generator" className="btn btn-primary btn-lg">
                  <span>Get Started</span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M4 10h12m0 0l-4-4m4 4l-4 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <button onClick={scrollToHowItWorks} className="btn btn-secondary btn-lg">
                  How It Works
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.features}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionBadge}>Benefits</span>
              <h2 className={styles.sectionTitle}>
                Everything you need for a
                <br />
                clean and polished resume
              </h2>
            </div>

            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>⚡</div>
                </div>
                <h3>Fast and intuitive</h3>
                <p>
                  A simple interface and basic hints help you assemble a CV without unnecessary
                  steps.
                </p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>🎨</div>
                </div>
                <h3>Clean templates</h3>
                <p>A collection of clear and neat templates that you can easily personalize.</p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>📱</div>
                </div>
                <h3>Works everywhere</h3>
                <p>Responsive layout lets you work from mobile, tablet, or desktop.</p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>📄</div>
                </div>
                <h3>PDF export</h3>
                <p>Download a ready-to-use PDF resume — fast and without complex settings.</p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>🔒</div>
                </div>
                <h3>Privacy</h3>
                <p>
                  By default, your data stays in your browser. Nothing is sent to the server without
                  your consent.
                </p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>💎</div>
                </div>
                <h3>Free basic version</h3>
                <p>
                  The essential functionality is free; additional features may become paid in the
                  future.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section ref={howItWorksRef} className={styles.howItWorks}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionBadge}>How it works</span>
              <h2 className={styles.sectionTitle}>
                Three simple steps to a
                <br />
                complete CV
              </h2>
            </div>

            <div className={styles.steps}>
              <div className={styles.step}>
                <div className={styles.stepContent}>
                  <div className={styles.stepNumber}>01</div>
                  <h3>Choose a template</h3>
                  <p>Pick a template that fits your style and professional field best.</p>
                </div>
                <div className={styles.stepVisual}>
                  <div className={styles.stepCard}>
                    <Layers size={48} strokeWidth={1.5} />
                  </div>
                </div>
              </div>

              <div className={styles.step}>
                <div className={styles.stepContent}>
                  <div className={styles.stepNumber}>02</div>
                  <h3>Fill in your information</h3>
                  <p>
                    Add personal details, experience, education, and skills — all in a simple
                    interface.
                  </p>
                </div>
                <div className={styles.stepVisual}>
                  <div className={styles.stepCard}>
                    <Edit3 size={48} strokeWidth={1.5} />
                  </div>
                </div>
              </div>

              <div className={styles.step}>
                <div className={styles.stepContent}>
                  <div className={styles.stepNumber}>03</div>
                  <h3>Download PDF</h3>
                  <p>Get a PDF version of your resume and use it to apply for jobs.</p>
                </div>
                <div className={styles.stepVisual}>
                  <div className={styles.stepCard}>
                    <Download size={48} strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className="container">
            <div className={styles.ctaCard}>
              <div className={styles.ctaBackground}>
                <div className={styles.ctaOrb1}></div>
                <div className={styles.ctaOrb2}></div>
              </div>
              <div className={styles.ctaContent}>
                <h2>Ready to create your CV?</h2>
                <p>
                  Try the service and create your first resume — no registration or extra setup
                  required.
                </p>
                <Link href="/generator" className="btn btn-primary btn-lg">
                  Start
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M4 10h12m0 0l-4-4m4 4l-4 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
