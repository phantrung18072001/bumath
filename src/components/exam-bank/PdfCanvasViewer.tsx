import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { Skeleton } from "@/components/ui/skeleton";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfPageCanvasProps {
  doc: PDFDocumentProxy;
  pageNumber: number;
  totalPages: number;
  zoomPercent: number;
  title: string;
  allowContextMenu: boolean;
}

function PdfPageCanvas({
  doc,
  pageNumber,
  totalPages,
  zoomPercent,
  title,
  allowContextMenu,
}: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let renderTask: RenderTask | null = null;

    async function renderPage() {
      const page = await doc.getPage(pageNumber);
      if (cancelled || !canvasRef.current) return;

      const baseScale = 1.4 * (zoomPercent / 100);
      const outputScale = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: baseScale });

      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      if (!context) return;

      canvas.width = Math.floor(viewport.width * outputScale);
      canvas.height = Math.floor(viewport.height * outputScale);
      canvas.style.width = "100%";
      canvas.style.height = "auto";

      renderTask = page.render({
        canvas,
        canvasContext: context,
        viewport,
        transform: outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined,
      });

      await renderTask.promise;
      if (!cancelled) setRendered(true);
    }

    renderPage().catch(() => {});

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [doc, pageNumber, zoomPercent]);

  return (
    <div className="bg-bm-white rounded-md border border-bm-line shadow-sm overflow-hidden">
      {!rendered && <Skeleton className="w-full aspect-[1/1.414]" />}
      <canvas
        ref={canvasRef}
        aria-label={`${title} — trang ${pageNumber}`}
        onContextMenu={(e) => {
          if (!allowContextMenu) e.preventDefault();
        }}
        className={rendered ? "block w-full h-auto select-none" : "hidden"}
      />
      {totalPages > 1 && (
        <div className="px-3 py-1 border-t border-bm-line/60 bg-bm-surface/50 text-right text-[11px] font-semibold text-bm-ink-muted bm-tabular">
          Trang {pageNumber} / {totalPages}
        </div>
      )}
    </div>
  );
}

export interface PdfCanvasViewerProps {
  url: string;
  title: string;
  zoomPercent: number;
  allowContextMenu?: boolean;
}

export default function PdfCanvasViewer({
  url,
  title,
  zoomPercent,
  allowContextMenu = true,
}: PdfCanvasViewerProps) {
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setPdfDoc(null);
    setError(false);

    const loadingTask = pdfjsLib.getDocument({ url });
    let loadedDoc: PDFDocumentProxy | null = null;

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          doc.destroy().catch(() => {});
          return;
        }
        loadedDoc = doc;
        setPdfDoc(doc);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
      loadingTask.destroy().catch(() => {});
      loadedDoc?.destroy().catch(() => {});
    };
  }, [url]);

  if (error) {
    return (
      <div className="rounded-md border border-bm-line bg-bm-white p-10 text-center text-sm text-bm-red-dark">
        Không thể hiển thị tệp PDF này. Vui lòng thử lại sau.
      </div>
    );
  }

  if (!pdfDoc) {
    return <Skeleton className="w-full h-[72vh] rounded-md bg-bm-white" />;
  }

  const pageNumbers = Array.from({ length: pdfDoc.numPages }, (_, i) => i + 1);

  return (
    <div className="space-y-4">
      {pageNumbers.map((pageNumber) => (
        <PdfPageCanvas
          key={`${pageNumber}-${zoomPercent}`}
          doc={pdfDoc}
          pageNumber={pageNumber}
          totalPages={pdfDoc.numPages}
          zoomPercent={zoomPercent}
          title={title}
          allowContextMenu={allowContextMenu}
        />
      ))}
    </div>
  );
}
