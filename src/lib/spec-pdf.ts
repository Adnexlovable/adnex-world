import jsPDF from "jspdf";
import type { Machine } from "@/data/machines";
import { CONTACT } from "./contact";

export const downloadSpecPdf = (m: Machine) => {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 48;

  // Header band
  doc.setFillColor(211, 47, 47);
  doc.rect(0, 0, W, 90, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text("ADNEX", M, 42);
  doc.setFontSize(10);
  doc.text("Heavy Machinery • Luxury 4x4 • Touring Gear", M, 62);
  doc.text("Sultanate of Oman • Est. 2014", M, 78);

  // Title
  doc.setTextColor(20, 20, 20);
  doc.setFontSize(20);
  doc.text(m.title, M, 130);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(120, 120, 120);
  doc.text(m.category.toUpperCase(), M, 148);

  // Description
  doc.setTextColor(40, 40, 40);
  doc.setFontSize(11);
  const descLines = doc.splitTextToSize(m.longDescription, W - M * 2);
  doc.text(descLines, M, 174);
  let y = 174 + descLines.length * 14 + 20;

  // Specs section
  doc.setFillColor(245, 245, 245);
  doc.rect(M, y, W - M * 2, 28, "F");
  doc.setTextColor(211, 47, 47);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("FULL SPECIFICATIONS", M + 12, y + 18);
  y += 40;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(40, 40, 40);
  m.fullSpecs.forEach((s) => {
    doc.setTextColor(110, 110, 110);
    doc.text(s.label, M, y);
    doc.setTextColor(20, 20, 20);
    doc.setFont("helvetica", "bold");
    doc.text(s.value, W - M, y, { align: "right" });
    doc.setFont("helvetica", "normal");
    y += 18;
    doc.setDrawColor(230, 230, 230);
    doc.line(M, y - 6, W - M, y - 6);
  });

  y += 14;
  // Features
  doc.setFillColor(245, 245, 245);
  doc.rect(M, y, W - M * 2, 28, "F");
  doc.setTextColor(211, 47, 47);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("KEY FEATURES", M + 12, y + 18);
  y += 40;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(40, 40, 40);
  m.features.forEach((f) => {
    if (y > H - 100) {
      doc.addPage();
      y = M;
    }
    doc.setTextColor(211, 47, 47);
    doc.text("•", M, y);
    doc.setTextColor(40, 40, 40);
    const lines = doc.splitTextToSize(f, W - M * 2 - 14);
    doc.text(lines, M + 14, y);
    y += lines.length * 14 + 4;
  });

  // Footer
  const fy = H - 60;
  doc.setDrawColor(211, 47, 47);
  doc.setLineWidth(2);
  doc.line(M, fy, W - M, fy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(20, 20, 20);
  doc.text("ADNEX — Sultanate of Oman", M, fy + 18);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(110, 110, 110);
  doc.text(`WhatsApp: ${CONTACT.whatsappDisplay}`, M, fy + 32);
  doc.text(`Email: ${CONTACT.email}`, W - M, fy + 32, { align: "right" });

  doc.save(`ADNEX-${m.slug}.pdf`);
};