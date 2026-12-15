import { ReactNode, useId } from "react";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import styles from "./Generator.module.css";

export function Section({
  title,
  hint,
  addLabel,
  onAdd,
  children
}: {
  title: string;
  hint?: string;
  addLabel?: string;
  onAdd?: () => void;
  children: ReactNode;
}) {
  const headingId = useId();
  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 id={headingId} className={styles.sectionTitle}>
            {title}
          </h2>
          {hint && <p className={styles.sectionHint}>{hint}</p>}
        </div>
        {onAdd && (
          <button type="button" className="btn btn-secondary" onClick={onAdd}>
            <Plus size={18} aria-hidden="true" />
            {addLabel}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className={styles.emptyState}>{children}</p>;
}

export function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className={styles.removeBtn} onClick={onClick} aria-label={label}>
      <Trash2 size={18} aria-hidden="true" />
      <span className={styles.removeText}>Remove</span>
    </button>
  );
}

export function Field({
  label,
  hint,
  error,
  className,
  children
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: (props: {
    id: string;
    "aria-describedby"?: string;
    "aria-invalid"?: true;
  }) => ReactNode;
}) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;
  return (
    <div className={`${styles.field} ${className ?? ""}`}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {children({
        id,
        "aria-describedby": message ? messageId : undefined,
        "aria-invalid": error ? true : undefined
      })}
      {message && (
        <p id={messageId} className={error ? styles.error : styles.helpText}>
          {error && <AlertCircle size={14} aria-hidden="true" />}
          {message}
        </p>
      )}
    </div>
  );
}
