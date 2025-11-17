import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./home.module.css";
import { Layers, Edit3, Download } from "lucide-react";

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        {/* Hero Section */}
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
                Швидко · Просто · Безкоштовно
              </div>

              <h1 className={styles.heroTitle}>
                Створи своє ідеальне
                <span className={styles.gradient}> резюме</span> за кілька хвилин
              </h1>

              <p className={styles.heroDescription}>
                Простий інструмент для швидкого створення CV: вибір шаблону, заповнення даних і
                експорт у PDF. Підходить як початковий варіант або для швидкої підготовки резюме.
              </p>

              <div className={styles.heroActions}>
                <Link href="/generator" className="btn btn-primary btn-lg">
                  <span>Почати зараз</span>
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
                <button className={`btn btn-secondary btn-lg ${styles.btnSecondary}`}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2" />
                    <path
                      d="M8 10l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Переглянути шаблони</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className={styles.features}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionBadge}>Переваги</span>
              <h2 className={styles.sectionTitle}>
                Все, що потрібно для
                <br />
                акуратного резюме
              </h2>
            </div>

            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>⚡</div>
                </div>
                <h3>Швидко та інтуїтивно</h3>
                <p>Простий інтерфейс і базові підказки допомагають зібрати CV без зайвих кроків.</p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>🎨</div>
                </div>
                <h3>Чіткі шаблони</h3>
                <p>
                  Колекція зрозумілих і охайних шаблонів, які можна швидко налаштувати під себе.
                </p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>📱</div>
                </div>
                <h3>Працює скрізь</h3>
                <p>Адаптивна верстка дозволяє працювати з мобільного, планшета або десктопу.</p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>📄</div>
                </div>
                <h3>PDF експорт</h3>
                <p>Завантаж готове резюме у форматі PDF — швидко й без держих налаштувань.</p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>🔒</div>
                </div>
                <h3>Приватність</h3>
                <p>
                  За замовчуванням дані залишаються в браузері. Нічого не відправляється на сервер
                  без вашої згоди.
                </p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIconWrapper}>
                  <div className={styles.featureIcon}>💎</div>
                </div>
                <h3>Базова версія безкоштовна</h3>
                <p>
                  Базовий функціонал доступний безоплатно; додаткові опції можуть бути платними в
                  майбутньому.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className={styles.howItWorks}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionBadge}>Як це працює</span>
              <h2 className={styles.sectionTitle}>
                Три простих кроки до
                <br />
                готового CV
              </h2>
            </div>

            <div className={styles.steps}>
              <div className={styles.step}>
                <div className={styles.stepContent}>
                  <div className={styles.stepNumber}>01</div>
                  <h3>Оберіть шаблон</h3>
                  <p>
                    Виберіть шаблон, який найбільше підходить вашому стилю та предметній області.
                  </p>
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
                  <h3>Заповніть інформацію</h3>
                  <p>
                    Додайте особисті дані, досвід, освіту та навички — усе в одному простому
                    інтерфейсі.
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
                  <h3>Завантажте PDF</h3>
                  <p>Отримайте PDF-версію резюме та використовуйте її для подачі на вакансії.</p>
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

        {/* CTA Section */}
        <section className={styles.cta}>
          <div className="container">
            <div className={styles.ctaCard}>
              <div className={styles.ctaBackground}>
                <div className={styles.ctaOrb1}></div>
                <div className={styles.ctaOrb2}></div>
              </div>
              <div className={styles.ctaContent}>
                <h2>Готові створити своє CV?</h2>
                <p>
                  Спробуйте сервіс і складіть перше резюме — без реєстрації та зайвих налаштувань.
                </p>
                <Link href="/generator" className="btn btn-primary btn-lg">
                  Почати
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
