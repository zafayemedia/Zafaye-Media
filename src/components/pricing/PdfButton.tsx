import fs from "node:fs";
import path from "node:path";
import type { Pdf } from "@/lib/services-data";

// Renders nothing when the file is not in /public/pdf, so a missing PDF never
// ships as a broken link. The check runs at build time on static pages.
export default function PdfButton({ pdf, label }: { pdf: Pdf; label: string }) {
  const onDisk = path.join(process.cwd(), "public", "pdf", pdf.file);
  if (!fs.existsSync(onDisk)) return null;

  return (
    <a
      href={`/pdf/${pdf.file}`}
      download={pdf.downloadName}
      className="zm-btn zm-btn-line zm-pdf"
    >
      {label} <span aria-hidden="true">&#8595;</span>
    </a>
  );
}
