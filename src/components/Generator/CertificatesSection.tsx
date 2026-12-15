import { ICertificate } from "@/types/ICertificate";
import { isUrl } from "./validation";
import { EmptyState, Field, EntryActions, Section } from "./Section";
import { SectionProps } from "./types";
import { moveItem } from "@/lib/moveItem";
import styles from "./Generator.module.css";

export default function CertificatesSection({ cvData, setCVData }: SectionProps) {
  const add = () =>
    setCVData(prev => ({
      ...prev,
      certificates: [
        ...prev.certificates,
        { id: Date.now().toString(), name: "", issuer: "", year: "", url: "" }
      ]
    }));
  const remove = (id: string) =>
    setCVData(prev => ({ ...prev, certificates: prev.certificates.filter(p => p.id !== id) }));
  const move = (index: number, delta: number) =>
    setCVData(prev => ({ ...prev, certificates: moveItem(prev.certificates, index, delta) }));
  const update = (id: string, field: keyof ICertificate, value: string) =>
    setCVData(prev => ({
      ...prev,
      certificates: prev.certificates.map(p => (p.id === id ? { ...p, [field]: value } : p))
    }));

  return (
    <Section
      title="Certificates"
      hint="Courses and credentials. The name links to the URL if you add one."
      addLabel="Add certificate"
      onAdd={add}
    >
      {cvData.certificates.map((certificate, i) => (
        <div key={certificate.id} className={styles.card}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>
              {certificate.name.trim() || `Certificate ${i + 1}`}
            </h3>
            <EntryActions
              noun="certificate"
              index={i}
              count={cvData.certificates.length}
              onMove={d => move(i, d)}
              onRemove={() => remove(certificate.id)}
            />
          </div>
          <div className={styles.formGrid}>
            <Field label="Name">
              {p => (
                <input
                  {...p}
                  type="text"
                  className={styles.input}
                  placeholder="AWS Certified Developer"
                  value={certificate.name}
                  onChange={e => update(certificate.id, "name", e.target.value)}
                />
              )}
            </Field>
            <Field label="Issuer">
              {p => (
                <input
                  {...p}
                  type="text"
                  className={styles.input}
                  placeholder="Amazon Web Services"
                  value={certificate.issuer}
                  onChange={e => update(certificate.id, "issuer", e.target.value)}
                />
              )}
            </Field>
            <Field label="Year">
              {p => (
                <input
                  {...p}
                  type="text"
                  inputMode="numeric"
                  className={styles.input}
                  placeholder="2025"
                  value={certificate.year}
                  onChange={e => update(certificate.id, "year", e.target.value)}
                />
              )}
            </Field>
            <Field
              label="URL"
              error={
                isUrl(certificate.url) ? undefined : "Enter a web address like github.com/name."
              }
            >
              {p => (
                <input
                  {...p}
                  type="text"
                  inputMode="url"
                  className={styles.input}
                  placeholder="https://example.com/credential"
                  value={certificate.url}
                  onChange={e => update(certificate.id, "url", e.target.value)}
                />
              )}
            </Field>
          </div>
        </div>
      ))}
      {cvData.certificates.length === 0 && (
        <EmptyState>No certificates yet. Add the ones that matter for the role.</EmptyState>
      )}
    </Section>
  );
}
