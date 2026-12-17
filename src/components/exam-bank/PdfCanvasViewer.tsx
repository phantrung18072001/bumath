import { useEffect, useState, type ReactElement } from "react";
import { Viewer, Worker } from "@react-pdf-viewer/core";
import {
  defaultLayoutPlugin,
  type ToolbarProps,
  type ToolbarSlot,
} from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.js?url";
import { Skeleton } from "@/components/ui/skeleton";
import { convertImageUrlToPdfBytes } from "@/lib/pdf/images-to-pdf";

export interface PdfCanvasViewerProps {
  url: string;
  title: string;
  isImage?: boolean;
  downloadFileName?: string;
  allowDownloadAndPrint?: boolean;
  allowContextMenu?: boolean;
}

const EmptySlot = () => <></>;

export default function PdfCanvasViewer({
  url,
  title,
  isImage = false,
  downloadFileName,
  allowDownloadAndPrint = false,
  allowContextMenu = true,
}: PdfCanvasViewerProps) {
  const [converted, setConverted] = useState<{ url: string; bytes: Uint8Array } | null>(null);
  const [convertErrorUrl, setConvertErrorUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isImage) return;
    let cancelled = false;

    convertImageUrlToPdfBytes(url)
      .then((bytes) => {
        if (!cancelled) {
          setConvertErrorUrl(null);
          setConverted({ url, bytes });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setConvertErrorUrl(url);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isImage, url]);

  const defaultLayoutPluginInstance = defaultLayoutPlugin({
    toolbarPlugin: {
      getFilePlugin: {
        fileNameGenerator: () => downloadFileName || "de-thi.pdf",
      },
    },
    renderToolbar: (Toolbar: (props: ToolbarProps) => ReactElement) => (
      <Toolbar>
        {defaultLayoutPluginInstance.toolbarPluginInstance.renderDefaultToolbar(
          (slots: ToolbarSlot) => ({
            ...slots,
            Open: EmptySlot,
            OpenMenuItem: EmptySlot,
            SwitchTheme: EmptySlot,
            SwitchThemeMenuItem: EmptySlot,
            ...(allowDownloadAndPrint
              ? {}
              : {
                  Download: EmptySlot,
                  DownloadMenuItem: EmptySlot,
                  Print: EmptySlot,
                  PrintMenuItem: EmptySlot,
                }),
          }),
        )}
      </Toolbar>
    ),
  });

  if (isImage && convertErrorUrl === url) {
    return (
      <div className="p-4 sm:p-6">
        <div className="mx-auto max-w-4xl rounded-xl border border-bm-line bg-bm-white p-10 text-center text-sm text-bm-red-dark">
          Không tải được tài liệu. Vui lòng thử lại sau.
        </div>
      </div>
    );
  }

  const resolvedFileUrl = isImage ? (converted?.url === url ? converted.bytes : null) : url;

  if (!resolvedFileUrl) {
    return (
      <div className="p-4 sm:p-6 h-full">
        <Skeleton className="w-full h-full rounded-xl bg-bm-white" />
      </div>
    );
  }

  return (
    <div
      className="h-full w-full"
      aria-label={title}
      onContextMenu={(e) => {
        if (!allowContextMenu) e.preventDefault();
      }}
    >
      <Worker workerUrl={pdfWorkerUrl}>
        <Viewer
          key={url}
          fileUrl={resolvedFileUrl}
          plugins={[defaultLayoutPluginInstance]}
          theme="light"
        />
      </Worker>
    </div>
  );
}
