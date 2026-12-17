import { PDFDocument } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { convertImagesToPdfFile } from "./images-to-pdf";

// Valid 1x1 transparent PNG
const ONE_PX_PNG = Uint8Array.from([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6,
  0, 0, 0, 31, 21, 196, 137, 0, 0, 0, 10, 73, 68, 65, 84, 120, 156, 99, 0, 1, 0, 0, 5, 0, 1,
  13, 10, 45, 180, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130,
]);

describe("convertImagesToPdfFile", () => {
  it("merges multiple PNG images into a multi-page PDF File", async () => {
    const img1 = new File([ONE_PX_PNG], "trang-1.png", { type: "image/png" });
    const img2 = new File([ONE_PX_PNG], "trang-2.png", { type: "image/png" });

    const pdfFile = await convertImagesToPdfFile([img1, img2], "Đề chuyên KHTN");

    expect(pdfFile.type).toBe("application/pdf");
    expect(pdfFile.name).toBe("de-chuyen-khtn.pdf");

    const bytes = await pdfFile.arrayBuffer();
    const header = new TextDecoder().decode(bytes.slice(0, 5));
    expect(header).toBe("%PDF-");

    const parsed = await PDFDocument.load(bytes);
    expect(parsed.getPageCount()).toBe(2);
  });

  it("throws when called with no files", async () => {
    await expect(convertImagesToPdfFile([])).rejects.toThrow(/ít nhất 1 tệp ảnh/i);
  });
});
