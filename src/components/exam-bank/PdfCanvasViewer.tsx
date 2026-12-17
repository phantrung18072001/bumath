import type { ReactElement } from "react";
import { Viewer, Worker } from "@react-pdf-viewer/core";
import {
  defaultLayoutPlugin,
  type ToolbarProps,
  type ToolbarSlot,
} from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.js?url";

export interface PdfCanvasViewerProps {
  url: string;
  title: string;
  allowDownloadAndPrint?: boolean;
  allowContextMenu?: boolean;
}

const EmptySlot = () => <></>;

export default function PdfCanvasViewer({
  url,
  title,
  allowDownloadAndPrint = false,
  allowContextMenu = true,
}: PdfCanvasViewerProps) {
  const defaultLayoutPluginInstance = defaultLayoutPlugin({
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
          fileUrl={url}
          plugins={[defaultLayoutPluginInstance]}
          theme="light"
        />
      </Worker>
    </div>
  );
}
