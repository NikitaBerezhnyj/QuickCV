import { useRef, useState } from "react";
import { Camera, User } from "lucide-react";
import PhotoCropDialog from "./PhotoCropDialog";
import { SectionProps } from "./types";
import styles from "./Generator.module.css";

export default function PhotoPicker({ cvData, setCVData }: SectionProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPending(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className={`${styles.photoPicker} ${styles.fullWidth}`}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFile}
        data-testid="photo-input"
      />
      <button
        type="button"
        className={styles.avatar}
        aria-label={cvData.photo ? "Change photo" : "Add photo"}
        onClick={() => inputRef.current?.click()}
      >
        {cvData.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cvData.photo} alt="" />
        ) : (
          <User size={36} aria-hidden="true" />
        )}
        <span className={styles.avatarBadge} aria-hidden="true">
          <Camera size={14} />
        </span>
      </button>
      <div className={styles.photoInfo}>
        <span className={styles.photoTitle}>Photo</span>
        <span className={styles.helpText}>Optional. Stays in this browser.</span>
        {cvData.photo && (
          <div className={styles.photoActions}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={cvData.showPhoto}
                onChange={e => setCVData(prev => ({ ...prev, showPhoto: e.target.checked }))}
              />
              <span>Show photo in CV</span>
            </label>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setCVData(prev => ({ ...prev, photo: null }))}
            >
              Remove photo
            </button>
          </div>
        )}
      </div>
      {pending && (
        <PhotoCropDialog
          src={pending}
          onCancel={() => setPending(null)}
          onApply={photo => {
            setCVData(prev => ({ ...prev, photo, showPhoto: true }));
            setPending(null);
          }}
        />
      )}
    </div>
  );
}
