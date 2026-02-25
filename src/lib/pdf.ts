"use client";

import { CVData, TemplateId } from "@/types/cv";

export async function generatePDFBlob(
  cvData: CVData,
  templateId: TemplateId
): Promise<Blob> {
  const { pdf } = await import("@react-pdf/renderer");
  const { createPDFDocument } = await import("@/components/pdf/pdf-document");

  const doc = createPDFDocument(cvData, templateId);
  const blob = await pdf(doc).toBlob();
  return blob;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
