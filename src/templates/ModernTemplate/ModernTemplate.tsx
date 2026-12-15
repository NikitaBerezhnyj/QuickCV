import { ICVData } from "@/types/ICVData";
import { UserCircle, Mail, Phone, MapPin, Calendar } from "lucide-react";
import Image from "next/image";
import styles from "./ModernTemplate.module.css";

interface ModernTemplateProps {
  cvData: ICVData;
}

export const ModernTemplate = ({ cvData }: ModernTemplateProps) => (
  <div className={styles.container}>
    <div className={styles.header}>
      <div className={styles.headerContent}>
        <div className={styles.headerText}>
          <h1 className={styles.name}>{cvData.personalInfo.name || "Your Name"}</h1>
          <h2 className={styles.position}>{cvData.personalInfo.position || "Your Job Title"}</h2>
          <div className={styles.contactInfo}>
            {cvData.personalInfo.email && (
              <div className={styles.contactItem}>
                <Mail size={14} /> {cvData.personalInfo.email}
              </div>
            )}
            {cvData.personalInfo.phone && (
              <div className={styles.contactItem}>
                <Phone size={14} /> {cvData.personalInfo.phone}
              </div>
            )}
            {cvData.personalInfo.location && (
              <div className={styles.contactItem}>
                <MapPin size={14} /> {cvData.personalInfo.location}
              </div>
            )}
          </div>
        </div>

        {cvData.showPhoto && cvData.photo ? (
          <Image
            src={cvData.photo}
            alt="Profile"
            width={140}
            height={140}
            className={styles.profileImage}
          />
        ) : cvData.showPhoto ? (
          <div className={styles.placeholderImage}>
            <UserCircle size={70} style={{ opacity: 0.5 }} />
          </div>
        ) : null}
      </div>
    </div>

    <div className={styles.grid}>
      <div>
        {cvData.personalInfo.description && (
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>
              <div className={styles.sectionTitleLine} />
              ABOUT ME
            </h3>
            <p className={styles.sectionText}>{cvData.personalInfo.description}</p>
          </div>
        )}

        {cvData.experiences.length > 0 && (
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>
              <div className={styles.sectionTitleLine} />
              EXPERIENCE
            </h3>
            {cvData.experiences.map((exp, idx) => (
              <div key={exp.id} className={styles.timelineItem}>
                <div
                  className={`${styles.timelineBullet} ${
                    idx === 0 ? styles.timelineBulletFirst : ""
                  }`}
                />
                <div className={styles.timelineItemHeader}>
                  <strong className={styles.timelineItemPosition}>{exp.position}</strong>
                  <div className={styles.timelineItemDate}>
                    <Calendar size={12} />
                    {exp.startMonth} {exp.startYear} -{" "}
                    {exp.current ? "Present" : `${exp.endMonth} ${exp.endYear}`}
                  </div>
                </div>
                <div className={styles.timelineItemCompany}>{exp.company}</div>
                {exp.description && (
                  <p className={styles.timelineItemDescription}>{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {cvData.educations.length > 0 && (
          <div>
            <h3 className={styles.sectionTitle}>
              <div className={styles.sectionTitleLine} />
              EDUCATION
            </h3>
            {cvData.educations.map(edu => (
              <div key={edu.id} className={styles.timelineItem}>
                <div className={styles.timelineBullet} />
                <div className={styles.timelineItemHeader}>
                  <strong className={styles.timelineItemEducationDegree}>
                    {edu.degree} in {edu.field}
                  </strong>
                  <span className={styles.timelineItemDate}>
                    {edu.startYear} - {edu.endYear}
                  </span>
                </div>
                <div className={styles.timelineItemEducationSchool}>{edu.school}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        {(cvData.skills.hard || cvData.skills.soft) && (
          <div className={styles.sidebarSection}>
            <h3 className={styles.sidebarTitle}>Skills</h3>

            {cvData.skills.hard && (
              <div className={styles.skillCategoryWrapper}>
                <div className={styles.skillCategory}>Technical</div>
                <div>
                  {cvData.skills.hard.split(",").map((skill, idx) => (
                    <span key={idx} className={styles.skillItem}>
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {cvData.skills.soft && (
              <div className={styles.skillCategoryWrapper}>
                <div className={styles.skillCategory}>Soft Skills</div>
                <div>
                  {cvData.skills.soft.split(",").map((skill, idx) => (
                    <span key={idx} className={styles.skillItem}>
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {cvData.languages.length > 0 && (
          <div className={styles.sidebarSection}>
            <h3 className={styles.sidebarTitle}>Languages</h3>
            {cvData.languages.map(lang => (
              <div key={lang.id} className={styles.languageItem}>
                <span className={styles.languageName}>{lang.name}</span>
                <span className={styles.languageLevel}>{lang.level}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);
