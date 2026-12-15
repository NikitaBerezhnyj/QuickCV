import { ILink } from "@/types/ILink";
import { isUrl } from "./validation";
import { EmptyState, Field, EntryActions, Section } from "./Section";
import { SectionProps } from "./types";
import { moveItem } from "@/lib/moveItem";
import styles from "./Generator.module.css";

export default function LinksSection({ cvData, setCVData }: SectionProps) {
  const add = () =>
    setCVData(prev => ({
      ...prev,
      links: [...prev.links, { id: Date.now().toString(), label: "", url: "" }]
    }));
  const remove = (id: string) =>
    setCVData(prev => ({ ...prev, links: prev.links.filter(l => l.id !== id) }));
  const move = (index: number, delta: number) =>
    setCVData(prev => ({ ...prev, links: moveItem(prev.links, index, delta) }));
  const update = (id: string, field: keyof ILink, value: string) =>
    setCVData(prev => ({
      ...prev,
      links: prev.links.map(l => (l.id === id ? { ...l, [field]: value } : l))
    }));

  return (
    <Section
      title="Links"
      hint="Portfolio, GitHub, LinkedIn. https:// is added if missing."
      addLabel="Add link"
      onAdd={add}
    >
      {cvData.links.map((link, i) => (
        <div key={link.id} className={styles.row}>
          <Field label="Label">
            {p => (
              <input
                {...p}
                type="text"
                className={styles.input}
                placeholder="GitHub"
                value={link.label}
                onChange={e => update(link.id, "label", e.target.value)}
              />
            )}
          </Field>
          <Field
            label="URL"
            error={isUrl(link.url) ? undefined : "Enter a web address like github.com/name."}
          >
            {p => (
              <input
                {...p}
                type="text"
                inputMode="url"
                className={styles.input}
                placeholder="https://github.com/username"
                value={link.url}
                onChange={e => update(link.id, "url", e.target.value)}
              />
            )}
          </Field>
          <EntryActions
            noun="link"
            index={i}
            count={cvData.links.length}
            onMove={d => move(i, d)}
            onRemove={() => remove(link.id)}
          />
        </div>
      ))}
      {cvData.links.length === 0 && (
        <EmptyState>No links yet. Recruiters often look for a portfolio or GitHub.</EmptyState>
      )}
    </Section>
  );
}
