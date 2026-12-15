import { IExperience } from "@/types/IExperience";
import { isYear, YEAR_ERROR } from "./validation";
import { EmptyState, Field, EntryActions, Section } from "./Section";
import { SectionProps } from "./types";
import { moveItem } from "@/lib/moveItem";
import styles from "./Generator.module.css";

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

export default function ExperienceSection({ cvData, setCVData }: SectionProps) {
  const add = () =>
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
  const remove = (id: string) =>
    setCVData(prev => ({ ...prev, experiences: prev.experiences.filter(e => e.id !== id) }));
  const move = (index: number, delta: number) =>
    setCVData(prev => ({ ...prev, experiences: moveItem(prev.experiences, index, delta) }));
  const update = (id: string, field: keyof IExperience, value: string | boolean) =>
    setCVData(prev => ({
      ...prev,
      experiences: prev.experiences.map(e => (e.id === id ? { ...e, [field]: value } : e))
    }));

  return (
    <Section
      title="Work experience"
      hint="Most recent first."
      addLabel="Add experience"
      onAdd={add}
    >
      {cvData.experiences.map((exp, i) => (
        <div key={exp.id} className={styles.card}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>{exp.company.trim() || `Experience ${i + 1}`}</h3>
            <EntryActions
              noun="experience"
              index={i}
              count={cvData.experiences.length}
              onMove={d => move(i, d)}
              onRemove={() => remove(exp.id)}
            />
          </div>
          <div className={styles.formGrid}>
            <Field label="Company">
              {p => (
                <input
                  {...p}
                  type="text"
                  className={styles.input}
                  placeholder="Google"
                  value={exp.company}
                  onChange={e => update(exp.id, "company", e.target.value)}
                />
              )}
            </Field>
            <Field label="Position">
              {p => (
                <input
                  {...p}
                  type="text"
                  className={styles.input}
                  placeholder="Senior Developer"
                  value={exp.position}
                  onChange={e => update(exp.id, "position", e.target.value)}
                />
              )}
            </Field>
            <fieldset className={styles.dates}>
              <legend className={styles.label}>Start date</legend>
              <div className={styles.dateGroup}>
                <Field label="Month" className={styles.subField}>
                  {p => (
                    <select
                      {...p}
                      className={styles.select}
                      value={exp.startMonth}
                      onChange={e => update(exp.id, "startMonth", e.target.value)}
                    >
                      {MONTHS.map(m => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  )}
                </Field>
                <Field
                  label="Year"
                  className={styles.subField}
                  error={isYear(exp.startYear) ? undefined : YEAR_ERROR}
                >
                  {p => (
                    <input
                      {...p}
                      type="text"
                      inputMode="numeric"
                      className={styles.input}
                      placeholder="2020"
                      value={exp.startYear}
                      onChange={e => update(exp.id, "startYear", e.target.value)}
                    />
                  )}
                </Field>
              </div>
            </fieldset>
            <fieldset className={styles.dates}>
              <legend className={styles.label}>End date</legend>
              <div className={styles.dateGroup}>
                <Field label="Month" className={styles.subField}>
                  {p => (
                    <select
                      {...p}
                      className={styles.select}
                      value={exp.endMonth}
                      disabled={exp.current}
                      onChange={e => update(exp.id, "endMonth", e.target.value)}
                    >
                      {MONTHS.map(m => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  )}
                </Field>
                <Field
                  label="Year"
                  className={styles.subField}
                  error={exp.current || isYear(exp.endYear) ? undefined : YEAR_ERROR}
                >
                  {p => (
                    <input
                      {...p}
                      type="text"
                      inputMode="numeric"
                      className={styles.input}
                      placeholder="2024"
                      value={exp.endYear}
                      disabled={exp.current}
                      onChange={e => update(exp.id, "endYear", e.target.value)}
                    />
                  )}
                </Field>
              </div>
              <label className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={e => update(exp.id, "current", e.target.checked)}
                />
                <span>Currently working here</span>
              </label>
            </fieldset>
            <Field
              label="Description"
              hint="One achievement per line, starting with •."
              className={styles.fullWidth}
            >
              {p => (
                <textarea
                  {...p}
                  className={styles.textarea}
                  placeholder={
                    "• Built and maintained web applications\n• Led a team of 5 developers"
                  }
                  rows={4}
                  value={exp.description}
                  onChange={e => update(exp.id, "description", e.target.value)}
                />
              )}
            </Field>
          </div>
        </div>
      ))}
      {cvData.experiences.length === 0 && (
        <EmptyState>No work experience yet. Start with your most recent job.</EmptyState>
      )}
    </Section>
  );
}
