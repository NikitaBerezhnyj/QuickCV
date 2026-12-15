import { ICVData } from "@/types/ICVData";
import { UserCircle } from "lucide-react";
import Image from "next/image";
import styles from "./ClassicTemplate.module.css";

interface ClassicTemplateProps {
  cvData: ICVData;
}

export const ClassicTemplate = ({ cvData }: ClassicTemplateProps) => (
  <div className={styles.container}>
    <div className={styles.sidebar}>
      {cvData.showPhoto && cvData.photo && (
        <Image
          src={cvData.photo}
          alt="Profile"
          width={120}
          height={120}
          className={styles.profileImage}
        />
      )}
      {cvData.showPhoto && !cvData.photo && (
        <div className={styles.profilePlaceholder}>
          <UserCircle size={60} color="#7f8c8d" />
        </div>
      )}

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Contact</h3>
        {cvData.personalInfo.email && (
          <div className={styles.contactItem}>{cvData.personalInfo.email}</div>
        )}
        {cvData.personalInfo.phone && (
          <div className={styles.contactItem}>{cvData.personalInfo.phone}</div>
        )}
        {cvData.personalInfo.location && (
          <div className={styles.contactItem}>{cvData.personalInfo.location}</div>
        )}
      </div>

      {(cvData.skills.hard || cvData.skills.soft) && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Skills</h3>
          {cvData.skills.hard && (
            <div className={styles.skillItem}>
              <strong>Technical:</strong>
              {cvData.skills.hard}
            </div>
          )}
          {cvData.skills.soft && (
            <div className={styles.skillItem}>
              <strong>Soft Skills:</strong>
              {cvData.skills.soft}
            </div>
          )}
        </div>
      )}

      {cvData.languages.length > 0 && (
        <div>
          <h3 className={styles.sectionTitle}>Languages</h3>
          {cvData.languages.map(lang => (
            <div key={lang.id} className={styles.languageItem}>
              <strong>{lang.name}</strong> - {lang.level}
            </div>
          ))}
        </div>
      )}
    </div>

    <div className={styles.content}>
      <h1 className={styles.name}>{cvData.personalInfo.name || "Your Name"}</h1>
      <h2 className={styles.position}>{cvData.personalInfo.position || "Your Job Title"}</h2>

      {cvData.personalInfo.description && (
        <p className={styles.description}>{cvData.personalInfo.description}</p>
      )}

      {cvData.experiences.length > 0 && (
        <div className={styles.sectionLarge}>
          <h3 className={styles.sectionLargeTitle}>Experience</h3>
          {cvData.experiences.map(exp => (
            <div key={exp.id} className={styles.entry}>
              <div className={styles.entryHeader}>
                <strong className={styles.entryTitle}>{exp.position}</strong>
                <span className={styles.entryDate}>
                  {exp.startMonth} {exp.startYear} -{" "}
                  {exp.current ? "Present" : `${exp.endMonth} ${exp.endYear}`}
                </span>
              </div>
              <div className={styles.entryCompany}>{exp.company}</div>
              {exp.description && <p className={styles.entryDescription}>{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {cvData.educations.length > 0 && (
        <div>
          <h3 className={styles.sectionLargeTitle}>Education</h3>
          {cvData.educations.map(edu => (
            <div key={edu.id} className={styles.entry}>
              <div className={styles.entryHeader}>
                <strong className={styles.entryTitle}>
                  {edu.degree} in {edu.field}
                </strong>
                <span className={styles.entryDate}>
                  {edu.startYear} - {edu.endYear}
                </span>
              </div>
              <div className={styles.entrySchool}>{edu.school}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);
