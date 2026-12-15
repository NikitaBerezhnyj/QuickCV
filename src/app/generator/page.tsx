"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { TEMPLATE_NAMES } from "@/templates";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import TemplatePicker from "@/components/Generator/TemplatePicker";
import PersonalInfoSection from "@/components/Generator/PersonalInfoSection";
import LinksSection from "@/components/Generator/LinksSection";
import ProjectsSection from "@/components/Generator/ProjectsSection";
import SkillsSection from "@/components/Generator/SkillsSection";
import ExperienceSection from "@/components/Generator/ExperienceSection";
import EducationSection from "@/components/Generator/EducationSection";
import CertificatesSection from "@/components/Generator/CertificatesSection";
import LanguagesSection from "@/components/Generator/LanguagesSection";
import Preview from "@/components/Generator/Preview";
import styles from "@/components/Generator/Generator.module.css";
import { ICVData } from "@/types/ICVData";

const STORAGE_KEY = "cv_builder_data";

const DEFAULT_CV_DATA: ICVData = {
  selectedTemplate: TEMPLATE_NAMES[0],
  personalInfo: {
    name: "",
    position: "",
    email: "",
    phone: "",
    location: "",
    description: ""
  },
  skills: {
    hard: "",
    soft: ""
  },
  experiences: [],
  educations: [],
  languages: [],
  links: [],
  projects: [],
  certificates: [],
  photo: null,
  showPhoto: true
};

function loadSavedData(): ICVData {
  if (typeof window === "undefined") return DEFAULT_CV_DATA;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return DEFAULT_CV_DATA;
  try {
    const parsed: Partial<ICVData> = JSON.parse(saved);
    return {
      ...DEFAULT_CV_DATA,
      ...parsed,
      personalInfo: { ...DEFAULT_CV_DATA.personalInfo, ...parsed.personalInfo },
      skills: { ...DEFAULT_CV_DATA.skills, ...parsed.skills }
    };
  } catch {
    return DEFAULT_CV_DATA;
  }
}

const subscribeNothing = () => () => {};

export default function GeneratorPage() {
  const [cvData, setCVData] = useState<ICVData>(loadSavedData);
  // false on the server and during hydration, so saved data never reaches the first render
  const hydrated = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData));
  }, [cvData]);

  const sectionProps = { cvData, setCVData };

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.pageHeader}>
            <div>
              <h1 className={styles.title}>CV builder</h1>
              <p className={styles.subtitle}>Your data stays in this browser.</p>
            </div>
            <a href="#preview" className={`btn btn-secondary ${styles.previewLink}`}>
              Go to preview
            </a>
          </div>

          {hydrated && (
            <div className={styles.content}>
              <div className={styles.form}>
                <TemplatePicker {...sectionProps} />
                <PersonalInfoSection {...sectionProps} />
                <LinksSection {...sectionProps} />
                <ProjectsSection {...sectionProps} />
                <SkillsSection {...sectionProps} />
                <ExperienceSection {...sectionProps} />
                <EducationSection {...sectionProps} />
                <CertificatesSection {...sectionProps} />
                <LanguagesSection {...sectionProps} />
              </div>
              <Preview cvData={cvData} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
