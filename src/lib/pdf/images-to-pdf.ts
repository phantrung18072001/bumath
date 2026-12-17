import { PDFDocument, type PDFImage } from "pdf-lib";
import { slugify } from "@/lib/slugify";

const A4_WIDTH_PT = 595.28;

async function rasterizeToPngBytes(bytes: ArrayBuffer, mimeType: string): Promise<ArrayBuffer> {
  const blob = new Blob([bytes], { type: mimeType || "image/png" });
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Trình duyệt không hỗ trợ xử lý ảnh sang PDF.");
  }

  if (typeof createImageBitmap === "function") {
    const bitmap = await createImageBitmap(blob);
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
  } else {
    const url = URL.createObjectURL(blob);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Không thể đọc dữ liệu ảnh."));
        el.src = url;
      });
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      ctx.drawImage(img, 0, 0);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  const pngBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((out) => {
      if (out) resolve(out);
      else reject(new Error("Không thể chuyển đổi ảnh sang PNG."));
    }, "image/png");
  });

  return pngBlob.arrayBuffer();
}

function detectImageKind(mimeType: string, nameOrUrl: string): "png" | "jpg" | "other" {
  const mime = mimeType.toLowerCase();
  if (mime === "image/png") return "png";
  if (mime === "image/jpeg" || mime === "image/jpg") return "jpg";
  const cleanPath = nameOrUrl.split("?")[0]?.toLowerCase() ?? "";
  if (cleanPath.endsWith(".png")) return "png";
  if (cleanPath.endsWith(".jpg") || cleanPath.endsWith(".jpeg")) return "jpg";
  return "other";
}

async function embedImageBuffer(
  pdfDoc: PDFDocument,
  bytes: ArrayBuffer,
  mimeType: string,
  nameOrUrl: string,
): Promise<PDFImage> {
  const kind = detectImageKind(mimeType, nameOrUrl);
  if (kind === "png") {
    try {
      return await pdfDoc.embedPng(bytes);
    } catch {
      const normalized = await rasterizeToPngBytes(bytes, mimeType);
      return pdfDoc.embedPng(normalized);
    }
  }
  if (kind === "jpg") {
    try {
      return await pdfDoc.embedJpg(bytes);
    } catch {
      const normalized = await rasterizeToPngBytes(bytes, mimeType);
      return pdfDoc.embedPng(normalized);
    }
  }
  const normalized = await rasterizeToPngBytes(bytes, mimeType || "image/webp");
  return pdfDoc.embedPng(normalized);
}

function appendFullBleedPage(pdfDoc: PDFDocument, embedded: PDFImage): void {
  const aspectHeight =
    embedded.width > 0 ? (embedded.height / embedded.width) * A4_WIDTH_PT : A4_WIDTH_PT * 1.414;
  const page = pdfDoc.addPage([A4_WIDTH_PT, aspectHeight]);
  page.drawImage(embedded, {
    x: 0,
    y: 0,
    width: A4_WIDTH_PT,
    height: aspectHeight,
  });
}

/**
 * Merges one or more image files into a single aspect-preserving PDF `File`.
 */
export async function convertImagesToPdfFile(
  files: File[],
  outputBaseName = "de-thi",
): Promise<File> {
  if (files.length === 0) {
    throw new Error("Vui lòng chọn ít nhất 1 tệp ảnh.");
  }

  const pdfDoc = await PDFDocument.create();
  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const embedded = await embedImageBuffer(pdfDoc, bytes, file.type, file.name);
    appendFullBleedPage(pdfDoc, embedded);
  }

  const pdfBytes = await pdfDoc.save();
  const safeBase = slugify(outputBaseName) || "de-thi";
  return new File([pdfBytes], `${safeBase}.pdf`, { type: "application/pdf" });
}

/**
 * Fetches a single legacy image URL and wraps it into an in-memory PDF `Uint8Array`
 * so `@react-pdf-viewer/core` can display it uniformly alongside native PDFs.
 */
export async function convertImageUrlToPdfBytes(imageUrl: string): Promise<Uint8Array> {
  const response = await fetch(imageUrl);
  if (!response.ok) {
    throw new Error("Không tải được ảnh đề thi.");
  }
  const contentType = response.headers.get("content-type") ?? "";
  const bytes = await response.arrayBuffer();

  const pdfDoc = await PDFDocument.create();
  const embedded = await embedImageBuffer(pdfDoc, bytes, contentType, imageUrl);
  appendFullBleedPage(pdfDoc, embedded);
  return pdfDoc.save();
}
