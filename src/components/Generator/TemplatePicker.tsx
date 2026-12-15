import { TEMPLATE_NAMES } from "@/templates";
import { Section } from "./Section";
import { SectionProps } from "./types";
import styles from "./Generator.module.css";

export default function TemplatePicker({ cvData, setCVData }: SectionProps) {
  return (
    <Section title="Template">
      <div className={styles.templateGrid} role="radiogroup" aria-label="Template">
        {TEMPLATE_NAMES.map(name => {
          const selected = cvData.selectedTemplate === name;
          return (
            <label
              key={name}
              className={`${styles.templateTile} ${selected ? styles.templateTileActive : ""}`}
            >
              <input
                type="radio"
                name="template"
                className={styles.visuallyHidden}
                checked={selected}
                onChange={() => setCVData(prev => ({ ...prev, selectedTemplate: name }))}
              />
              <span
                className={`${styles.thumb} ${styles[`thumb${name}`] ?? ""}`}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </span>
              <span className={styles.templateName}>{name}</span>
              <span className={styles.templateState}>{selected ? "Selected" : " "}</span>
            </label>
          );
        })}
      </div>
    </Section>
  );
}
