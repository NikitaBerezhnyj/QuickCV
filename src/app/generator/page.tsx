"use client";

import { useState, useEffect } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Plus, Trash2, Download } from "lucide-react";
import { ClassicTemplate } from "@/templates/ClassicTemplate/ClassicTemplate";
import { ModernTemplate } from "@/templates/ModernTemplate/ModernTemplate";
import { MinimalTemplate } from "@/templates/MinimalTemplate/MinimalTemplate";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./generator.module.css";
import { ICVData } from "@/types/ICVData";
import { IEducation } from "@/types/IEducation";
import { IExperience } from "@/types/IExperience";
import { ILanguage } from "@/types/ILanguage";
import { ILink } from "@/types/ILink";

const TEMPLATES = ["Classic", "Modern", "Minimal"];
const DEGREE_LEVELS = [
  "Associate Degree",
  "Bachelor's Degree",
  "Master's Degree",
  "PhD",
  "Postdoctoral"
];
const LANGUAGE_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const STORAGE_KEY = "cv_builder_data";

const DEFAULT_CV_DATA: ICVData = {
  selectedTemplate: TEMPLATES[0],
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
  photo: null,
  showPhoto: true
};

export default function GeneratorPage() {
  const [cvData, setCVData] = useState<ICVData>(() => {
    if (typeof window === "undefined") return DEFAULT_CV_DATA;

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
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
    return DEFAULT_CV_DATA;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData));
  }, [cvData]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCVData(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const addEducation = () => {
    setCVData(prev => ({
      ...prev,
      educations: [
        ...prev.educations,
        {
          id: Date.now().toString(),
          school: "",
          degree: DEGREE_LEVELS[0],
          field: "",
          startYear: "",
          endYear: ""
        }
      ]
    }));
  };

  const removeEducation = (id: string) => {
    setCVData(prev => ({
      ...prev,
      educations: prev.educations.filter(e => e.id !== id)
    }));
  };

  const updateEducation = (id: string, field: keyof IEducation, value: string) => {
    setCVData(prev => ({
      ...prev,
      educations: prev.educations.map(e => (e.id === id ? { ...e, [field]: value } : e))
    }));
  };

  const addExperience = () => {
    setCVData(prev => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        {
          id: Date.now().toString(),
          company: "",
          position: "",
          startMonth: MONTHS[0],
          startYear: "",
          endMonth: MONTHS[0],
          endYear: "",
          current: false,
          description: ""
        }
      ]
    }));
  };

  const removeExperience = (id: string) => {
    setCVData(prev => ({
      ...prev,
      experiences: prev.experiences.filter(e => e.id !== id)
    }));
  };

  const updateExperience = (id: string, field: keyof IExperience, value: string | boolean) => {
    setCVData(prev => ({
      ...prev,
      experiences: prev.experiences.map(e => (e.id === id ? { ...e, [field]: value } : e))
    }));
  };

  const addLanguage = () => {
    setCVData(prev => ({
      ...prev,
      languages: [
        ...prev.languages,
        {
          id: Date.now().toString(),
          name: "",
          level: LANGUAGE_LEVELS[0]
        }
      ]
    }));
  };

  const removeLanguage = (id: string) => {
    setCVData(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l.id !== id)
    }));
  };

  const updateLanguage = (id: string, field: keyof ILanguage, value: string) => {
    setCVData(prev => ({
      ...prev,
      languages: prev.languages.map(l => (l.id === id ? { ...l, [field]: value } : l))
    }));
  };

  const addLink = () => {
    setCVData(prev => ({
      ...prev,
      links: [...prev.links, { id: Date.now().toString(), label: "", url: "" }]
    }));
  };

  const removeLink = (id: string) => {
    setCVData(prev => ({ ...prev, links: prev.links.filter(l => l.id !== id) }));
  };

  const updateLink = (id: string, field: keyof ILink, value: string) => {
    setCVData(prev => ({
      ...prev,
      links: prev.links.map(l => (l.id === id ? { ...l, [field]: value } : l))
    }));
  };

  const downloadPDF = async () => {
    const el = document.querySelector(`.${styles.cvDocument}`);

    if (!(el instanceof HTMLElement)) return;
    const cvElement = el;

    const originalOverflow = cvElement.style.overflow;
    const originalMaxHeight = cvElement.style.maxHeight;

    cvElement.style.overflow = "visible";
    cvElement.style.maxHeight = "none";

    const bg = document.createElement("div");
    bg.style.position = "absolute";
    bg.style.top = "0";
    bg.style.left = "0";
    bg.style.width = "100%";
    bg.style.height = "4000px";
    bg.style.background = "#ffffff";
    bg.style.zIndex = "-1";

    cvElement.prepend(bg);

    const canvas = await html2canvas(cvElement, { scale: 2 });

    bg.style.height = canvas.height + "px";

    const imgData = canvas.toDataURL("image/png");

    bg.remove();

    cvElement.style.overflow = originalOverflow;
    cvElement.style.maxHeight = originalMaxHeight;

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const ratio = pdfWidth / canvas.width;
    const imgHeight = canvas.height * ratio;

    if (imgHeight <= pdfHeight) {
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, imgHeight);
    } else {
      let heightLeft = imgHeight;
      let position = 0;

      while (heightLeft > 0) {
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
        position -= pdfHeight;
        if (heightLeft > 0) pdf.addPage();
      }
    }

    pdf.save(`${cvData.personalInfo.name || "CV"}.pdf`);
  };

  const renderTemplate = () => {
    switch (cvData.selectedTemplate) {
      case "Classic":
        return <ClassicTemplate cvData={cvData} />;
      case "Modern":
        return <ModernTemplate cvData={cvData} />;
      case "Minimal":
        return <MinimalTemplate cvData={cvData} />;
      default:
        return <ClassicTemplate cvData={cvData} />;
    }
  };

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>Create Your Resume</h1>
              <p className={styles.subtitle}>Fill in the form and get a professional CV</p>
            </div>
            <button className="btn btn-primary" onClick={downloadPDF}>
              <Download size={18} />
              Download PDF
            </button>
          </div>

          <div className={styles.content}>
            <div className={styles.formPanel}>
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Template</h2>
                <div className={styles.templateGrid}>
                  {TEMPLATES.map(template => (
                    <button
                      key={template}
                      className={`${styles.templateCard} ${
                        cvData.selectedTemplate === template ? styles.templateCardActive : ""
                      }`}
                      onClick={() => setCVData(prev => ({ ...prev, selectedTemplate: template }))}
                    >
                      <div className={styles.templatePreview}>{template}</div>
                    </button>
                  ))}
                </div>
              </section>

              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Personal Information</h2>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Full Name *</label>
                    <input
                      type="text"
                      className={styles.input}
                      placeholder="John Doe"
                      value={cvData.personalInfo.name}
                      onChange={e =>
                        setCVData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, name: e.target.value }
                        }))
                      }
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Job Title *</label>
                    <input
                      type="text"
                      className={styles.input}
                      placeholder="Frontend Developer"
                      value={cvData.personalInfo.position}
                      onChange={e =>
                        setCVData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, position: e.target.value }
                        }))
                      }
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Email</label>
                    <input
                      type="email"
                      className={styles.input}
                      placeholder="john@example.com"
                      value={cvData.personalInfo.email}
                      onChange={e =>
                        setCVData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, email: e.target.value }
                        }))
                      }
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Phone</label>
                    <input
                      type="tel"
                      className={styles.input}
                      placeholder="+1 (555) 123-4567"
                      value={cvData.personalInfo.phone}
                      onChange={e =>
                        setCVData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, phone: e.target.value }
                        }))
                      }
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Location</label>
                    <input
                      type="text"
                      className={styles.input}
                      placeholder="New York, USA"
                      value={cvData.personalInfo.location}
                      onChange={e =>
                        setCVData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, location: e.target.value }
                        }))
                      }
                    />
                  </div>

                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <label className={styles.label}>Professional Summary</label>
                    <textarea
                      className={styles.textarea}
                      placeholder="Brief description of your experience and skills..."
                      rows={4}
                      maxLength={250}
                      value={cvData.personalInfo.description}
                      onChange={e =>
                        setCVData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, description: e.target.value }
                        }))
                      }
                    />
                    <span className={styles.charCount}>
                      {cvData.personalInfo.description.length}/250
                    </span>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      className={styles.fileInput}
                      onChange={handlePhotoChange}
                    />
                    <label className={styles.checkbox}>
                      <input
                        type="checkbox"
                        checked={cvData.showPhoto}
                        onChange={e =>
                          setCVData(prev => ({ ...prev, showPhoto: e.target.checked }))
                        }
                      />
                      <span>Show photo in CV</span>
                    </label>
                  </div>
                </div>
              </section>

              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>Work Experience</h2>
                  <button className="btn btn-secondary" onClick={addExperience}>
                    <Plus size={18} />
                    Add
                  </button>
                </div>

                {cvData.experiences.map(exp => (
                  <div key={exp.id} className={styles.card}>
                    <div className={styles.cardHeader}>
                      <h3 className={styles.cardTitle}>Experience</h3>
                      <button className={styles.deleteBtn} onClick={() => removeExperience(exp.id)}>
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className={styles.formGrid}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Company</label>
                        <input
                          type="text"
                          className={styles.input}
                          placeholder="Google"
                          value={exp.company}
                          onChange={e => updateExperience(exp.id, "company", e.target.value)}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Position</label>
                        <input
                          type="text"
                          className={styles.input}
                          placeholder="Senior Developer"
                          value={exp.position}
                          onChange={e => updateExperience(exp.id, "position", e.target.value)}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Start Date</label>
                        <div className={styles.dateGroup}>
                          <select
                            className={styles.select}
                            value={exp.startMonth}
                            onChange={e => updateExperience(exp.id, "startMonth", e.target.value)}
                          >
                            {MONTHS.map(month => (
                              <option key={month} value={month}>
                                {month}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            className={styles.input}
                            placeholder="2020"
                            value={exp.startYear}
                            onChange={e => updateExperience(exp.id, "startYear", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>End Date</label>
                        <div className={styles.dateGroup}>
                          <select
                            className={styles.select}
                            value={exp.endMonth}
                            onChange={e => updateExperience(exp.id, "endMonth", e.target.value)}
                            disabled={exp.current}
                          >
                            {MONTHS.map(month => (
                              <option key={month} value={month}>
                                {month}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            className={styles.input}
                            placeholder="2024"
                            value={exp.endYear}
                            onChange={e => updateExperience(exp.id, "endYear", e.target.value)}
                            disabled={exp.current}
                          />
                        </div>
                        <label className={styles.checkbox}>
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={e => updateExperience(exp.id, "current", e.target.checked)}
                          />
                          <span>Currently working here</span>
                        </label>
                      </div>

                      <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <label className={styles.label}>Description</label>
                        <textarea
                          className={styles.textarea}
                          placeholder="• Developed and maintained web applications...&#10;• Led a team of 5 developers...&#10;• Improved performance by 40%..."
                          rows={4}
                          value={exp.description}
                          onChange={e => updateExperience(exp.id, "description", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {cvData.experiences.length === 0 && (
                  <div className={styles.emptyState}>
                    <p>No work experience added yet</p>
                  </div>
                )}
              </section>

              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>Education</h2>
                  <button className="btn btn-secondary" onClick={addEducation}>
                    <Plus size={18} />
                    Add
                  </button>
                </div>

                {cvData.educations.map(edu => (
                  <div key={edu.id} className={styles.card}>
                    <div className={styles.cardHeader}>
                      <h3 className={styles.cardTitle}>Education</h3>
                      <button className={styles.deleteBtn} onClick={() => removeEducation(edu.id)}>
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className={styles.formGrid}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Institution</label>
                        <input
                          type="text"
                          className={styles.input}
                          placeholder="Harvard University"
                          value={edu.school}
                          onChange={e => updateEducation(edu.id, "school", e.target.value)}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Degree</label>
                        <select
                          className={styles.select}
                          value={edu.degree}
                          onChange={e => updateEducation(edu.id, "degree", e.target.value)}
                        >
                          {DEGREE_LEVELS.map(degree => (
                            <option key={degree} value={degree}>
                              {degree}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Field of Study</label>
                        <input
                          type="text"
                          className={styles.input}
                          placeholder="Computer Science"
                          value={edu.field}
                          onChange={e => updateEducation(edu.id, "field", e.target.value)}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Start Year</label>
                        <input
                          type="text"
                          className={styles.input}
                          placeholder="2018"
                          value={edu.startYear}
                          onChange={e => updateEducation(edu.id, "startYear", e.target.value)}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>End Year</label>
                        <input
                          type="text"
                          className={styles.input}
                          placeholder="2022"
                          value={edu.endYear}
                          onChange={e => updateEducation(edu.id, "endYear", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {cvData.educations.length === 0 && (
                  <div className={styles.emptyState}>
                    <p>No education added yet</p>
                  </div>
                )}
              </section>

              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Skills</h2>

                <div className={styles.skillsSection}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Technical Skills</label>
                    <input
                      type="text"
                      className={styles.input}
                      placeholder="React, TypeScript, Node.js, Python, Docker"
                      value={cvData.skills.hard}
                      onChange={e =>
                        setCVData(prev => ({
                          ...prev,
                          skills: { ...prev.skills, hard: e.target.value }
                        }))
                      }
                    />
                    <span className={styles.helpText}>Separate with commas</span>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Soft Skills</label>
                    <input
                      type="text"
                      className={styles.input}
                      placeholder="Leadership, Communication, Problem Solving, Teamwork"
                      value={cvData.skills.soft}
                      onChange={e =>
                        setCVData(prev => ({
                          ...prev,
                          skills: { ...prev.skills, soft: e.target.value }
                        }))
                      }
                    />
                    <span className={styles.helpText}>Separate with commas</span>
                  </div>
                </div>
              </section>

              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>Languages</h2>
                  <button className="btn btn-secondary" onClick={addLanguage}>
                    <Plus size={18} />
                    Add
                  </button>
                </div>

                {cvData.languages.map(lang => (
                  <div key={lang.id} className={styles.languageCard}>
                    <div className={styles.formGroup}>
                      <input
                        type="text"
                        className={styles.input}
                        placeholder="English"
                        value={lang.name}
                        onChange={e => updateLanguage(lang.id, "name", e.target.value)}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <select
                        className={styles.select}
                        value={lang.level}
                        onChange={e => updateLanguage(lang.id, "level", e.target.value)}
                      >
                        {LANGUAGE_LEVELS.map(level => (
                          <option key={level} value={level}>
                            {level}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button className={styles.deleteBtn} onClick={() => removeLanguage(lang.id)}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}

                {cvData.languages.length === 0 && (
                  <div className={styles.emptyState}>
                    <p>No languages added yet</p>
                  </div>
                )}
              </section>

              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>Links</h2>
                  <button className="btn btn-secondary" onClick={addLink}>
                    <Plus size={18} />
                    Add
                  </button>
                </div>

                {cvData.links.map(link => (
                  <div key={link.id} className={styles.languageCard}>
                    <div className={styles.formGroup}>
                      <input
                        type="text"
                        className={styles.input}
                        placeholder="GitHub"
                        value={link.label}
                        onChange={e => updateLink(link.id, "label", e.target.value)}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <input
                        type="url"
                        className={styles.input}
                        placeholder="https://github.com/username"
                        value={link.url}
                        onChange={e => updateLink(link.id, "url", e.target.value)}
                      />
                    </div>
                    <button className={styles.deleteBtn} onClick={() => removeLink(link.id)}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}

                {cvData.links.length === 0 && (
                  <div className={styles.emptyState}>
                    <p>No links added yet</p>
                  </div>
                )}
              </section>
            </div>

            <div className={styles.previewPanel}>
              <div className={styles.previewSticky}>
                <div className={styles.previewHeader}>
                  <h3>Live Preview</h3>
                  <span className={styles.templateBadge}>{cvData.selectedTemplate}</span>
                </div>

                <div
                  className={`${styles.cvDocument} ${styles[cvData.selectedTemplate.toLowerCase()]}`}
                >
                  {renderTemplate()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
