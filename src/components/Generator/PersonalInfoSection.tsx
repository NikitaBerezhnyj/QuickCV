import { isEmail } from "./validation";
import { Field, Section } from "./Section";
import PhotoPicker from "./PhotoPicker";
import { SectionProps } from "./types";
import styles from "./Generator.module.css";

export default function PersonalInfoSection({ cvData, setCVData }: SectionProps) {
  const info = cvData.personalInfo;
  const set = (key: keyof typeof info, value: string) =>
    setCVData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [key]: value } }));

  return (
    <Section title="Personal information">
      <div className={styles.formGrid}>
        <PhotoPicker cvData={cvData} setCVData={setCVData} />
        <Field
          label="Full name"
          hint={info.name.trim() ? undefined : "Also used for the PDF file name."}
        >
          {p => (
            <input
              {...p}
              type="text"
              autoComplete="name"
              className={styles.input}
              placeholder="John Doe"
              value={info.name}
              onChange={e => set("name", e.target.value)}
            />
          )}
        </Field>
        <Field label="Job title">
          {p => (
            <input
              {...p}
              type="text"
              className={styles.input}
              placeholder="Frontend Developer"
              value={info.position}
              onChange={e => set("position", e.target.value)}
            />
          )}
        </Field>
        <Field
          label="Email"
          error={isEmail(info.email) ? undefined : "Enter an email like name@example.com."}
        >
          {p => (
            <input
              {...p}
              type="email"
              autoComplete="email"
              className={styles.input}
              placeholder="john@example.com"
              value={info.email}
              onChange={e => set("email", e.target.value)}
            />
          )}
        </Field>
        <Field label="Phone">
          {p => (
            <input
              {...p}
              type="tel"
              autoComplete="tel"
              className={styles.input}
              placeholder="+1 (555) 123-4567"
              value={info.phone}
              onChange={e => set("phone", e.target.value)}
            />
          )}
        </Field>
        <Field label="Location" className={styles.fullWidth}>
          {p => (
            <input
              {...p}
              type="text"
              className={styles.input}
              placeholder="New York, USA"
              value={info.location}
              onChange={e => set("location", e.target.value)}
            />
          )}
        </Field>
        <Field
          label="Professional summary"
          hint={`${info.description.length}/250 characters`}
          className={styles.fullWidth}
        >
          {p => (
            <textarea
              {...p}
              className={styles.textarea}
              placeholder="Two or three sentences about your experience and strengths."
              rows={4}
              maxLength={250}
              value={info.description}
              onChange={e => set("description", e.target.value)}
            />
          )}
        </Field>
      </div>
    </Section>
  );
}
