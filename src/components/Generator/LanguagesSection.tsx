import { ILanguage } from "@/types/ILanguage";
import { EmptyState, Field, EntryActions, Section } from "./Section";
import { SectionProps } from "./types";
import { moveItem } from "@/lib/moveItem";
import styles from "./Generator.module.css";

const LANGUAGE_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];

export default function LanguagesSection({ cvData, setCVData }: SectionProps) {
  const add = () =>
    setCVData(prev => ({
      ...prev,
      languages: [
        ...prev.languages,
        { id: Date.now().toString(), name: "", level: LANGUAGE_LEVELS[0] }
      ]
    }));
  const remove = (id: string) =>
    setCVData(prev => ({ ...prev, languages: prev.languages.filter(l => l.id !== id) }));
  const move = (index: number, delta: number) =>
    setCVData(prev => ({ ...prev, languages: moveItem(prev.languages, index, delta) }));
  const update = (id: string, field: keyof ILanguage, value: string) =>
    setCVData(prev => ({
      ...prev,
      languages: prev.languages.map(l => (l.id === id ? { ...l, [field]: value } : l))
    }));

  return (
    <Section title="Languages" addLabel="Add language" onAdd={add}>
      {cvData.languages.map((lang, i) => (
        <div key={lang.id} className={styles.row}>
          <Field label="Language">
            {p => (
              <input
                {...p}
                type="text"
                className={styles.input}
                placeholder="English"
                value={lang.name}
                onChange={e => update(lang.id, "name", e.target.value)}
              />
            )}
          </Field>
          <Field label="Level">
            {p => (
              <select
                {...p}
                className={styles.select}
                value={lang.level}
                onChange={e => update(lang.id, "level", e.target.value)}
              >
                {LANGUAGE_LEVELS.map(l => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            )}
          </Field>
          <EntryActions
            noun="language"
            index={i}
            count={cvData.languages.length}
            onMove={d => move(i, d)}
            onRemove={() => remove(lang.id)}
          />
        </div>
      ))}
      {cvData.languages.length === 0 && (
        <EmptyState>No languages yet. Add the ones you work in.</EmptyState>
      )}
    </Section>
  );
}
