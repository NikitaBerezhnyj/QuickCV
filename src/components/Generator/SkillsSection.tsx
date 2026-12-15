import { Field, Section } from "./Section";
import { SectionProps } from "./types";
import styles from "./Generator.module.css";

export default function SkillsSection({ cvData, setCVData }: SectionProps) {
  const set = (key: "hard" | "soft", value: string) =>
    setCVData(prev => ({ ...prev, skills: { ...prev.skills, [key]: value } }));

  return (
    <Section title="Skills">
      <div className={styles.formGrid}>
        <Field label="Technical skills" hint="Separate with commas." className={styles.fullWidth}>
          {p => (
            <input
              {...p}
              type="text"
              className={styles.input}
              placeholder="React, TypeScript, Node.js, Python, Docker"
              value={cvData.skills.hard}
              onChange={e => set("hard", e.target.value)}
            />
          )}
        </Field>
        <Field label="Soft skills" hint="Separate with commas." className={styles.fullWidth}>
          {p => (
            <input
              {...p}
              type="text"
              className={styles.input}
              placeholder="Leadership, Communication, Problem solving"
              value={cvData.skills.soft}
              onChange={e => set("soft", e.target.value)}
            />
          )}
        </Field>
      </div>
    </Section>
  );
}
