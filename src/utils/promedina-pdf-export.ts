import autoTable from 'jspdf-autotable';
import jsPDF from 'jspdf';
import JSZip from 'jszip';

export interface PromedinaPdfEntry {
  fileName: string;
  title: string;
  data: unknown;
}

export type AddPromedinaPdf = (entry: PromedinaPdfEntry) => Promise<void>;
export type ReportExportProgress = (completed: number, total: number) => void;
export type BuildPromedinaPdfArchive = (
  addPdf: AddPromedinaPdf,
  reportProgress: ReportExportProgress
) => Promise<void>;

const formatFieldName = (fieldName: string) =>
  fieldName
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]/g, ' ')
    .toLocaleUpperCase();

const flattenRecord = (value: unknown, path = '', rows: string[][] = []): string[][] => {
  if (value === null || value === undefined) {
    rows.push([path || 'DADOS', '-']);
    return rows;
  }

  if (value instanceof Date) {
    rows.push([path || 'DATA', value.toLocaleString()]);
    return rows;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      rows.push([path || 'DADOS', '-']);
      return rows;
    }

    value.forEach((item, index) => {
      flattenRecord(item, `${path || 'ITEM'} ${index + 1}`, rows);
    });
    return rows;
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value);
    if (entries.length === 0 && path) {
      rows.push([path, '-']);
    }

    entries.forEach(([key, item]) => {
      if (key === '__v') return;
      flattenRecord(item, path ? `${path} / ${formatFieldName(key)}` : formatFieldName(key), rows);
    });
    return rows;
  }

  rows.push([path || 'DADOS', String(value)]);
  return rows;
};

const safeFileName = (fileName: string) =>
  fileName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 100) || 'relatorio';

const createRecordPdf = ({ title, data }: PromedinaPdfEntry) => {
  const document = new jsPDF('p', 'mm', 'a4');
  const titleLines = document.splitTextToSize(title, 180);

  autoTable(document, {
    head: [['Campo', 'Dados']],
    body: flattenRecord(data),
    startY: 16 + titleLines.length * 6,
    margin: { top: 16 + titleLines.length * 6, right: 14, bottom: 12, left: 14 },
    styles: { fontSize: 8, cellPadding: 2, overflow: 'linebreak' },
    headStyles: { fillColor: [7, 184, 17] },
    columnStyles: { 0: { cellWidth: 65 }, 1: { cellWidth: 'auto' } },
    didDrawPage: () => {
      document.setFontSize(13);
      document.setFont('helvetica', 'bold');
      document.text(titleLines, 14, 12);
    },
  });

  return document;
};

export const createPromedinaPdfArchive = async (
  buildArchive: BuildPromedinaPdfArchive,
  zipFileName: string,
  onProgress: ReportExportProgress
) => {
  const zip = new JSZip();
  const usedNames = new Set<string>();
  let fileCount = 0;

  await buildArchive(
    async (entry) => {
      const baseName = safeFileName(entry.fileName);
      let fileName = `${baseName}.pdf`;
      let suffix = 2;

      while (usedNames.has(fileName)) {
        fileName = `${baseName}_${suffix}.pdf`;
        suffix += 1;
      }

      usedNames.add(fileName);
      zip.file(fileName, createRecordPdf(entry).output('blob'));
      fileCount += 1;
    },
    onProgress
  );

  if (fileCount === 0) {
    throw new Error('Não há relatórios disponíveis para exportar.');
  }

  const archive = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(archive);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeFileName(zipFileName)}.zip`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  return fileCount;
};
