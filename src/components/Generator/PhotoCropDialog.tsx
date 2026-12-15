import { useEffect, useRef, useState } from "react";
import Cropper, { Area } from "react-easy-crop";
import { cropToDataUrl } from "./cropImage";
import styles from "./Generator.module.css";

interface PhotoCropDialogProps {
  src: string;
  onApply: (photo: string) => void;
  onCancel: () => void;
}

export default function PhotoCropDialog({ src, onApply, onCancel }: PhotoCropDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const apply = async () => {
    if (area) onApply(await cropToDataUrl(src, area));
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.cropDialog}
      aria-labelledby="crop-title"
      onCancel={onCancel}
    >
      <h2 id="crop-title" className={styles.cropTitle}>
        Adjust your photo
      </h2>
      <div className={styles.cropArea}>
        <Cropper
          image={src}
          crop={crop}
          zoom={zoom}
          aspect={1}
          cropShape="round"
          showGrid={false}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={(_, pixels) => setArea(pixels)}
        />
      </div>
      <label className={styles.zoomRow}>
        <span>Zoom</span>
        <input
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          onChange={e => setZoom(Number(e.target.value))}
        />
      </label>
      <p className={styles.helpText}>Drag to move, use the slider to zoom.</p>
      <div className={styles.cropActions}>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="btn btn-primary" onClick={apply} disabled={!area}>
          Use photo
        </button>
      </div>
    </dialog>
  );
}
