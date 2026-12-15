import { ReactNode, useId } from "react";
import { AlertCircle, ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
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

export function EntryActions({
  noun,
  index,
  count,
  onMove,
  onRemove
}: {
  noun: string;
  index: number;
  count: number;
  onMove: (delta: number) => void;
  onRemove: () => void;
}) {
  const n = index + 1;
  return (
    <div className={styles.entryActions}>
      <button
        type="button"
        className={styles.iconBtn}
        onClick={() => onMove(-1)}
        disabled={index === 0}
        aria-label={`Move ${noun} ${n} up`}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={styles.iconBtn}
        onClick={() => onMove(1)}
        disabled={index === count - 1}
        aria-label={`Move ${noun} ${n} down`}
      >
        <ArrowDown size={18} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={styles.removeBtn}
        onClick={onRemove}
        aria-label={`Remove ${noun} ${n}`}
      >
        <Trash2 size={18} aria-hidden="true" />
        <span className={styles.removeText}>Remove</span>
      </button>
    </div>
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
