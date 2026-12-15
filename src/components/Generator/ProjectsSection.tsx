import { IProject } from "@/types/IProject";
import { isUrl } from "./validation";
import { EmptyState, Field, EntryActions, Section } from "./Section";
import { SectionProps } from "./types";
import { moveItem } from "@/lib/moveItem";
import styles from "./Generator.module.css";

export default function ProjectsSection({ cvData, setCVData }: SectionProps) {
  const add = () =>
    setCVData(prev => ({
      ...prev,
      projects: [
        ...prev.projects,
        { id: Date.now().toString(), name: "", description: "", url: "" }
      ]
    }));
  const remove = (id: string) =>
    setCVData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
  const move = (index: number, delta: number) =>
    setCVData(prev => ({ ...prev, projects: moveItem(prev.projects, index, delta) }));
  const update = (id: string, field: keyof IProject, value: string) =>
    setCVData(prev => ({
      ...prev,
      projects: prev.projects.map(p => (p.id === id ? { ...p, [field]: value } : p))
    }));

  return (
    <Section
      title="Projects"
      hint="Your own work. The name links to the URL if you add one."
      addLabel="Add project"
      onAdd={add}
    >
      {cvData.projects.map((project, i) => (
        <div key={project.id} className={styles.card}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>{project.name.trim() || `Project ${i + 1}`}</h3>
            <EntryActions
              noun="project"
              index={i}
              count={cvData.projects.length}
              onMove={d => move(i, d)}
              onRemove={() => remove(project.id)}
            />
          </div>
          <div className={styles.formGrid}>
            <Field label="Name">
              {p => (
                <input
                  {...p}
                  type="text"
                  className={styles.input}
                  placeholder="QuickCV"
                  value={project.name}
                  onChange={e => update(project.id, "name", e.target.value)}
                />
              )}
            </Field>
            <Field
              label="URL"
              error={isUrl(project.url) ? undefined : "Enter a web address like github.com/name."}
            >
              {p => (
                <input
                  {...p}
                  type="text"
                  inputMode="url"
                  className={styles.input}
                  placeholder="https://github.com/username/project"
                  value={project.url}
                  onChange={e => update(project.id, "url", e.target.value)}
                />
              )}
            </Field>
            <Field label="Description" className={styles.fullWidth}>
              {p => (
                <textarea
                  {...p}
                  className={styles.textarea}
                  placeholder="What it does, your role and the stack."
                  rows={3}
                  value={project.description}
                  onChange={e => update(project.id, "description", e.target.value)}
                />
              )}
            </Field>
          </div>
        </div>
      ))}
      {cvData.projects.length === 0 && (
        <EmptyState>No projects yet. Add one or two that show what you can build.</EmptyState>
      )}
    </Section>
  );
}
