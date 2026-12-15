import { ICVData } from "@/types/ICVData";
import { UserCircle } from "lucide-react";
import Image from "next/image";
import styles from "./MinimalTemplate.module.css";

interface MinimalTemplateProps {
  cvData: ICVData;
}

export const MinimalTemplate = ({ cvData }: MinimalTemplateProps) => (
  <div className={styles.container}>
    <div className={styles.header}>
      {cvData.showPhoto && cvData.photo ? (
        <Image
          src={cvData.photo}
          alt="Profile"
          width={100}
          height={100}
          className={styles.profileImage}
        />
      ) : cvData.showPhoto ? (
        <div className={styles.placeholderImage}>
          <UserCircle size={50} color="#9ca3af" />
        </div>
      ) : null}

      <h1 className={styles.name}>{cvData.personalInfo.name || "Your Name"}</h1>
      <h2 className={styles.position}>{cvData.personalInfo.position || "Your Job Title"}</h2>

      <div className={styles.contactInfo}>
        {cvData.personalInfo.email && <span>{cvData.personalInfo.email}</span>}
        {cvData.personalInfo.phone && <span>{cvData.personalInfo.phone}</span>}
        {cvData.personalInfo.location && <span>{cvData.personalInfo.location}</span>}
      </div>
    </div>

    <div className={styles.grid}>
      <div>
        {cvData.personalInfo.description && (
          <div className={styles.section}>
            <p className={styles.description}>{cvData.personalInfo.description}</p>
          </div>
        )}

        {cvData.experiences.length > 0 && (
          <div className={styles.section}>
            <h3 className={styles.sectionTitleMain}>Experience</h3>
            {cvData.experiences.map(exp => (
              <div key={exp.id} className={styles.experienceItem}>
                <div style={{ marginBottom: "8px" }}>
                  <strong className={styles.itemTitle}>{exp.position}</strong>
                  <div className={styles.itemSubtitle}>{exp.company}</div>
                </div>
                <div className={styles.itemDate}>
                  {exp.startMonth} {exp.startYear} —{" "}
                  {exp.current ? "Present" : `${exp.endMonth} ${exp.endYear}`}
                </div>
                {exp.description && <p className={styles.itemDescription}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {cvData.educations.length > 0 && (
          <div>
            <h3 className={styles.sectionTitleMain}>Education</h3>
            {cvData.educations.map(edu => (
              <div key={edu.id} className={styles.educationItem}>
                <div style={{ marginBottom: "8px" }}>
                  <strong className={styles.itemTitle}>
                    {edu.degree} in {edu.field}
                  </strong>
                  <div className={styles.itemSubtitle}>{edu.school}</div>
                </div>
                <div className={styles.itemDate}>
                  {edu.startYear} — {edu.endYear}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        {(cvData.skills.hard || cvData.skills.soft) && (
          <div className={styles.sidebarSection}>
            <h3 className={styles.sectionTitle}>Skills</h3>
            {cvData.skills.hard && <div className={styles.skillText}>{cvData.skills.hard}</div>}
            {cvData.skills.soft && <div className={styles.skillText}>{cvData.skills.soft}</div>}
          </div>
        )}

        {cvData.languages.length > 0 && (
          <div>
            <h3 className={styles.sectionTitle}>Languages</h3>
            <ul className={styles.languageList}>
              {cvData.languages.map(lang => (
                <li key={lang.id}>
                  {lang.name} — {lang.level}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  </div>
);
