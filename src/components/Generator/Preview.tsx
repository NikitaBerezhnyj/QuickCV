import { useEffect, useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { Download, Info } from "lucide-react";
import { TEMPLATES, TEMPLATE_NAMES } from "@/templates";
import { registerFonts } from "@/templates/fonts";
import { countPages } from "@/templates/pageCount";
import PdfPreview from "@/components/PdfPreview/PdfPreview";
import { ICVData } from "@/types/ICVData";
import styles from "./Generator.module.css";

export default function Preview({ cvData }: { cvData: ICVData }) {
  const Template = TEMPLATES[cvData.selectedTemplate] ?? TEMPLATES[TEMPLATE_NAMES[0]];
  const [previewBlob, setPreviewBlob] = useState<Blob | null>(null);
  const [pageCount, setPageCount] = useState(1);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      registerFonts();
      const blob = await pdf(<Template cvData={cvData} />).toBlob();
      const pages = countPages(new Uint8Array(await blob.arrayBuffer()));
      if (cancelled) return;
      setPageCount(pages);
      setPreviewBlob(blob);
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [cvData, Template]);

  const downloadPDF = async () => {
    registerFonts();
    const url = URL.createObjectURL(await pdf(<Template cvData={cvData} />).toBlob());
    const link = document.createElement("a");
    link.href = url;
    const name = cvData.personalInfo.name.trim().replace(/\s+/g, "_");
    link.download = name ? `${name}_CV.pdf` : "CV.pdf";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="preview" className={styles.preview} aria-labelledby="preview-title">
      <div className={styles.previewHeader}>
        <div>
          <h2 id="preview-title" className={styles.sectionTitle}>
            Preview
          </h2>
          <p className={styles.sectionHint}>{cvData.selectedTemplate} template, A4</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={downloadPDF}>
          <Download size={18} aria-hidden="true" />
          Download PDF
        </button>
      </div>
      <PdfPreview blob={previewBlob} />
      {pageCount > 1 && (
        <p className={styles.notice} role="status">
          <Info size={16} aria-hidden="true" />
          Recruiters recommend keeping a CV to one page.
        </p>
      )}
    </section>
  );
}
