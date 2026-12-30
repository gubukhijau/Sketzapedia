import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatRupiah } from './format';

export interface PdfLineItem {
  description: string;
  qty: number;
  unit: string;
  unitPrice: number;
}

export interface BusinessDocPdfPayload {
  docType: 'QUOTATION' | 'INVOICE' | 'KUITANSI';
  template: 'minimalis' | 'korporat' | 'lime';
  docNumber: string;
  issueDate: string;
  dueOrValidDate: string;
  statusLabel?: string;
  paidAmount?: number;
  senderName: string;
  senderAddress: string;
  senderPhone: string;
  senderEmail: string;
  clientName: string;
  clientCompany: string;
  clientAddress: string;
  clientPhone: string;
  items: PdfLineItem[];
  discountPercent: number;
  taxPercent: number;
  additionalCost: number;
  notes: string;
  paymentInfo: string;
  signatoryName: string;
}

export function exportBusinessDocumentPdf(data: BusinessDocPdfPayload): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const margin = 16;

  // Color palette based on selected template
  const accentColor: [number, number, number] =
    data.template === 'lime'
      ? [132, 204, 22]
      : data.template === 'korporat'
        ? [15, 23, 42]
        : [38, 38, 38];

  const headerTextColor: [number, number, number] =
    data.template === 'lime' ? [20, 46, 5] : [255, 255, 255];

  if (data.template === 'minimalis') {
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.5);
    doc.line(margin, 32, pageWidth - margin, 32);

    doc.setTextColor(17, 24, 39);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(17);
    doc.text(data.senderName || 'Nama Perusahaan', margin, 20);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      [data.senderAddress, [data.senderPhone, data.senderEmail].filter(Boolean).join(' · ')].filter(Boolean),
      margin,
      25,
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(17, 24, 39);
    doc.text(data.docType, pageWidth - margin, 20, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(75, 85, 99);
    doc.text(data.docNumber || '-', pageWidth - margin, 26, { align: 'right' });
  } else {
    doc.setFillColor(...accentColor);
    doc.rect(0, 0, pageWidth, 34, 'F');

    doc.setTextColor(...headerTextColor);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(data.senderName || 'Nama Perusahaan', margin, 16);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(
      [data.senderAddress, [data.senderPhone, data.senderEmail].filter(Boolean).join(' · ')].filter(Boolean),
      margin,
      22,
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(data.docType, pageWidth - margin, 16, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(`No. ${data.docNumber || '-'}`, pageWidth - margin, 22, { align: 'right' });
  }

  let y = 44;

  // Client & Document meta
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(data.docType === 'KUITANSI' ? 'TELAH DITERIMA DARI' : 'DITUJUKAN KEPADA', margin, y);
  doc.text('INFORMASI DOKUMEN', pageWidth - margin - 65, y);

  y += 5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(17, 24, 39);
  doc.text(data.clientName || '-', margin, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(55, 65, 81);
  doc.text(`Tanggal Terbit : ${data.issueDate || '-'}`, pageWidth - margin - 65, y);

  y += 5;
  if (data.clientCompany) {
    doc.text(data.clientCompany, margin, y);
  }
  const secondLabel =
    data.docType === 'QUOTATION'
      ? 'Berlaku s/d'
      : data.docType === 'KUITANSI'
        ? 'Tanggal Bayar'
        : 'Jatuh Tempo';
  doc.text(`${secondLabel} : ${data.dueOrValidDate || '-'}`, pageWidth - margin - 65, y);

  y += 5;
  const addrLines = doc.splitTextToSize(data.clientAddress || '', 85);
  if (addrLines.length > 0 && addrLines[0]) {
    doc.text(addrLines, margin, y);
  }
  if (data.statusLabel) {
    doc.setFont('helvetica', 'bold');
    doc.text(`Status : ${data.statusLabel}`, pageWidth - margin - 65, y);
    doc.setFont('helvetica', 'normal');
  }

  y = Math.max(y + Math.max(addrLines.length, 1) * 4.5, 66);
  if (data.clientPhone) {
    doc.text(data.clientPhone, margin, y);
    y += 6;
  } else {
    y += 3;
  }

  // Table
  const subtotal = data.items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
  const discountAmount = subtotal * (Math.max(0, Math.min(100, data.discountPercent)) / 100);
  const taxable = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxable * (Math.max(0, data.taxPercent) / 100);
  const grandTotal = taxable + taxAmount + Math.max(0, data.additionalCost);

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    head: [['No', 'Deskripsi Item / Jasa', 'Qty', 'Satuan', 'Harga Satuan', 'Subtotal']],
    body: data.items.map((item, idx) => [
      String(idx + 1),
      item.description || '-',
      String(item.qty),
      item.unit || 'pcs',
      formatRupiah(item.unitPrice),
      formatRupiah(item.qty * item.unitPrice),
    ]),
    styles: {
      fontSize: 9,
      cellPadding: 3,
      textColor: [31, 41, 55],
      lineColor: [229, 231, 235],
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: data.template === 'minimalis' ? [243, 244, 246] : accentColor,
      textColor: data.template === 'minimalis' ? [17, 24, 39] : headerTextColor,
      fontStyle: 'bold',
    },
    columnStyles: {
      0: { cellWidth: 10, halign: 'center' },
      2: { cellWidth: 16, halign: 'right' },
      3: { cellWidth: 20, halign: 'center' },
      4: { cellWidth: 34, halign: 'right' },
      5: { cellWidth: 36, halign: 'right' },
    },
  });

  const finalY = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY ?? y + 30) + 8;

  // Totals block
  const totalsX = pageWidth - margin - 78;
  let ty = finalY;
  const drawRow = (label: string, value: string, bold = false) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(bold ? 10.5 : 9);
    doc.setTextColor(bold ? 17 : 75, bold ? 24 : 85, bold ? 39 : 99);
    doc.text(label, totalsX, ty);
    doc.text(value, pageWidth - margin, ty, { align: 'right' });
    ty += bold ? 7 : 5.5;
  };

  drawRow('Subtotal', formatRupiah(subtotal));
  if (data.discountPercent > 0) {
    drawRow(`Diskon (${data.discountPercent}%)`, `- ${formatRupiah(discountAmount)}`);
  }
  if (data.taxPercent > 0) {
    drawRow(`Pajak / PPN (${data.taxPercent}%)`, formatRupiah(taxAmount));
  }
  if (data.additionalCost > 0) {
    drawRow('Biaya Tambahan', formatRupiah(data.additionalCost));
  }
  doc.setDrawColor(209, 213, 219);
  doc.line(totalsX, ty - 2, pageWidth - margin, ty - 2);
  ty += 2;
  drawRow('TOTAL AKHIR', formatRupiah(grandTotal), true);

  if (data.docType !== 'QUOTATION' && typeof data.paidAmount === 'number' && data.paidAmount > 0) {
    drawRow('Sudah Dibayar', formatRupiah(data.paidAmount));
    const remaining = Math.max(0, grandTotal - data.paidAmount);
    drawRow('Sisa Tagihan', formatRupiah(remaining), true);
  }

  // Notes & Payment info
  let ny = finalY;
  doc.setFontSize(8.5);
  if (data.paymentInfo) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(17, 24, 39);
    doc.text('Informasi Pembayaran', margin, ny);
    ny += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(75, 85, 99);
    const pLines = doc.splitTextToSize(data.paymentInfo, 90);
    doc.text(pLines, margin, ny);
    ny += pLines.length * 4 + 4;
  }

  if (data.notes) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(17, 24, 39);
    doc.text('Catatan & Syarat', margin, ny);
    ny += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(75, 85, 99);
    const nLines = doc.splitTextToSize(data.notes, 90);
    doc.text(nLines, margin, ny);
    ny += nLines.length * 4;
  }

  // Signature
  const sigY = Math.max(ty + 18, ny + 18);
  if (sigY < 265) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(55, 65, 81);
    doc.text('Hormat kami,', pageWidth - margin - 45, sigY);
    doc.setDrawColor(156, 163, 175);
    doc.line(pageWidth - margin - 45, sigY + 19, pageWidth - margin, sigY + 19);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(17, 24, 39);
    doc.text(data.signatoryName || data.senderName || 'Penanggung Jawab', pageWidth - margin - 45, sigY + 24);
  }

  // Footer note
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text('Dokumen ini dibuat menggunakan SKETZAPEDIA.COM — Tools That Make Work Easier.', margin, 287);

  const safeFile = `${data.docType.toLowerCase()}-${(data.docNumber || 'dokumen').replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`;
  doc.save(safeFile);
}

export function exportSummaryPdf(title: string, sections: { heading: string; rows: [string, string][] }[], footnote?: string): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const margin = 16;

  doc.setFillColor(132, 204, 22);
  doc.rect(0, 0, 210, 6, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(17, 24, 39);
  doc.text(title, margin, 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(`Dibuat melalui SKETZAPEDIA.COM · ${new Date().toLocaleDateString('id-ID')}`, margin, 28);

  let y = 36;
  for (const section of sections) {
    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      head: [[section.heading, 'Nilai / Estimasi']],
      body: section.rows,
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [23, 23, 23], textColor: [255, 255, 255] },
      columnStyles: { 1: { halign: 'right', cellWidth: 60 } },
    });
    y = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY ?? y + 20) + 8;
  }

  if (footnote) {
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    const lines = doc.splitTextToSize(footnote, 210 - margin * 2);
    doc.text(lines, margin, Math.min(y, 275));
  }

  const safeName = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50);
  doc.save(`sketzapedia-${safeName}.pdf`);
}
