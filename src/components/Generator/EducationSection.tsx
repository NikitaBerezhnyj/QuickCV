import { IEducation } from "@/types/IEducation";
import { isYear, YEAR_ERROR } from "./validation";
import { EmptyState, Field, EntryActions, Section } from "./Section";
import { SectionProps } from "./types";
import { moveItem } from "@/lib/moveItem";
import styles from "./Generator.module.css";

const DEGREE_LEVELS = [
  "Associate Degree",
  "Bachelor's Degree",
  "Master's Degree",
  "PhD",
  "Postdoctoral"
];

export default function EducationSection({ cvData, setCVData }: SectionProps) {
  const add = () =>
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
  const remove = (id: string) =>
    setCVData(prev => ({ ...prev, educations: prev.educations.filter(e => e.id !== id) }));
  const move = (index: number, delta: number) =>
    setCVData(prev => ({ ...prev, educations: moveItem(prev.educations, index, delta) }));
  const update = (id: string, field: keyof IEducation, value: string) =>
    setCVData(prev => ({
      ...prev,
      educations: prev.educations.map(e => (e.id === id ? { ...e, [field]: value } : e))
    }));

  return (
    <Section title="Education" addLabel="Add education" onAdd={add}>
      {cvData.educations.map((edu, i) => (
        <div key={edu.id} className={styles.card}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>{edu.school.trim() || `Education ${i + 1}`}</h3>
            <EntryActions
              noun="education"
              index={i}
              count={cvData.educations.length}
              onMove={d => move(i, d)}
              onRemove={() => remove(edu.id)}
            />
          </div>
          <div className={styles.formGrid}>
            <Field label="Institution">
              {p => (
                <input
                  {...p}
                  type="text"
                  className={styles.input}
                  placeholder="Harvard University"
                  value={edu.school}
                  onChange={e => update(edu.id, "school", e.target.value)}
                />
              )}
            </Field>
            <Field label="Degree">
              {p => (
                <select
                  {...p}
                  className={styles.select}
                  value={edu.degree}
                  onChange={e => update(edu.id, "degree", e.target.value)}
                >
                  {DEGREE_LEVELS.map(d => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Field of study" className={styles.fullWidth}>
              {p => (
                <input
                  {...p}
                  type="text"
                  className={styles.input}
                  placeholder="Computer Science"
                  value={edu.field}
                  onChange={e => update(edu.id, "field", e.target.value)}
                />
              )}
            </Field>
            <Field label="Start year" error={isYear(edu.startYear) ? undefined : YEAR_ERROR}>
              {p => (
                <input
                  {...p}
                  type="text"
                  inputMode="numeric"
                  className={styles.input}
                  placeholder="2018"
                  value={edu.startYear}
                  onChange={e => update(edu.id, "startYear", e.target.value)}
                />
              )}
            </Field>
            <Field label="End year" error={isYear(edu.endYear) ? undefined : YEAR_ERROR}>
              {p => (
                <input
                  {...p}
                  type="text"
                  inputMode="numeric"
                  className={styles.input}
                  placeholder="2022"
                  value={edu.endYear}
                  onChange={e => update(edu.id, "endYear", e.target.value)}
                />
              )}
            </Field>
          </div>
        </div>
      ))}
      {cvData.educations.length === 0 && (
        <EmptyState>No education yet. Add your highest degree first.</EmptyState>
      )}
    </Section>
  );
}
