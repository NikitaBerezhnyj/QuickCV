"use client";

import { useEffect, useRef } from "react";
import styles from "./PdfPreview.module.css";

type PdfJs = typeof import("pdfjs-dist");

let pdfjsPromise: Promise<PdfJs> | undefined;

const loadPdfjs = () => {
  pdfjsPromise ??= import("pdfjs-dist").then(pdfjs => {
    pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/build/pdf.worker.min.mjs",
      import.meta.url
    ).toString();
    return pdfjs;
  });
  return pdfjsPromise;
};

export default function PdfPreview({ blob }: { blob: Blob | null }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!blob || !container) return;
    let cancelled = false;

    (async () => {
      const pdfjs = await loadPdfjs();
      const loadingTask = pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) });
      const doc = await loadingTask.promise;
      const cssWidth = container.clientWidth;
      const scale = window.devicePixelRatio || 1;
      const canvases: HTMLCanvasElement[] = [];

      for (let n = 1; n <= doc.numPages && !cancelled; n++) {
        const page = await doc.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: (cssWidth / base.width) * scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.className = styles.page;
        await page.render({ canvas, viewport }).promise;
        canvases.push(canvas);
      }

      if (!cancelled) container.replaceChildren(...canvases);
      void loadingTask.destroy();
    })().catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [blob]);

  return (
    <div className={styles.frame}>
      <div ref={containerRef} className={styles.pages} aria-label="CV preview" />
    </div>
  );
}
