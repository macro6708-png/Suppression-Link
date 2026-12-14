import { toCanvas } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { getSectionsForReportType } from '../data/nfpa25Catalog';
import { getReportMeta, normalizeReportType } from '../data/reportRegistry';
import { InspectionReport } from '../types/itm';

export interface ExportPdfOptions {
  autoPrint?: boolean;
}

export interface ExportPdfResult {
  filename: string;
  blobUrl: string;
}

const REPORT_STATIONERY_URL =
  '/assets/aistudio/Blueprint_Sprinkler_System_Report_Background_06f4a2be.png';

function buildSafePdfFilename(report: InspectionReport): string {
  const meta = getReportMeta(report.reportType);
  const parts = [
    meta.shortTitle,
    report.propertyName?.trim() || '',
    report.id.toUpperCase(),
  ].filter(Boolean);
  const slug = parts
    .join('_')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');
  return `${slug || 'NFPA25_Report'}.pdf`;
}

async function createLightenedStationeryDataUrl(): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth || 1102;
        const h = img.naturalHeight || 1427;
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);

        // Lightened stationery artwork for crisp report legibility
        ctx.save();
        ctx.globalAlpha = 0.38;
        ctx.drawImage(img, 0, 0, w, h);
        ctx.restore();

        // Seamless horizontal feather across the left riser pipe into the content area
        const hGrad = ctx.createLinearGradient(0, 0, w, 0);
        hGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        hGrad.addColorStop(0.09, 'rgba(255, 255, 255, 0.14)');
        hGrad.addColorStop(0.16, 'rgba(255, 255, 255, 0.56)');
        hGrad.addColorStop(0.42, 'rgba(255, 255, 255, 0.42)');
        hGrad.addColorStop(1, 'rgba(255, 255, 255, 0.34)');
        ctx.fillStyle = hGrad;
        ctx.fillRect(0, Math.round(h * 0.06), w, Math.round(h * 0.885));

        resolve(c.toDataURL('image/jpeg', 0.92));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = REPORT_STATIONERY_URL;
  });
}

function findCleanBreakY(
  ctx: CanvasRenderingContext2D,
  width: number,
  idealBottomY: number,
  minY: number
): number {
  const searchTop = Math.max(minY + 120, idealBottomY - 56);
  const sampleStepX = Math.max(4, Math.floor(width / 120));

  for (let y = idealBottomY; y >= searchTop; y -= 2) {
    const rowData = ctx.getImageData(0, y, width, 1).data;
    let isBlankRow = true;
    for (let x = 16; x < width - 16; x += sampleStepX) {
      const idx = x * 4;
      const r = rowData[idx];
      const g = rowData[idx + 1];
      const b = rowData[idx + 2];
      const a = rowData[idx + 3];
      if (a > 20 && (r < 245 || g < 245 || b < 245)) {
        isBlankRow = false;
        break;
      }
    }
    if (isBlankRow) {
      return y;
    }
  }

  return idealBottomY;
}

function buildStructuredPdfFallback(
  report: InspectionReport,
  filterBySelectedFreq: boolean,
  stationeryDataUrl: string | null
): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter' });
  const rType = normalizeReportType(report.reportType);
  const meta = getReportMeta(rType);
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const leftMargin = stationeryDataUrl ? 86 : 36;
  const rightMargin = 28;
  const maxWidth = pageWidth - leftMargin - rightMargin;
  const topY = stationeryDataUrl ? 56 : 44;
  const bottomLimit = stationeryDataUrl ? pageHeight - 52 : pageHeight - 40;
  let y = topY;

  const paintPageStationery = () => {
    if (stationeryDataUrl) {
      doc.addImage(stationeryDataUrl, 'JPEG', 0, 0, pageWidth, pageHeight);
    }
  };

  paintPageStationery();

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      paintPageStationery();
      y = topY;
    }
  };

  const centerX = leftMargin + maxWidth / 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.text(meta.printTitle, centerX, y, { align: 'center', maxWidth });
  y += 20;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(
    `Building SuppressionLink ITM  |  ${meta.formCode} (${meta.standardBadge})  |  Report # ${report.id.toUpperCase()}`,
    centerX,
    y,
    { align: 'center', maxWidth }
  );
  y += 16;
  doc.line(leftMargin, y, pageWidth - rightMargin, y);
  y += 15;

  const headerPairs: [string, string][] = [
    ['Property Name', report.propertyName || '—'],
    ['Property Address', report.propertyAddress || '—'],
    ['Property Phone', report.propertyPhone || '—'],
    ['Inspector', report.inspectorName || '—'],
    ['Contract No.', report.contractNo || '—'],
    ['Inspection Date', report.inspectionDate || '—'],
    ['Contractor', report.contractorName || '—'],
    ['License / Cert #', report.licenseNo || '—'],
  ];

  doc.setFontSize(9.5);
  for (const [k, v] of headerPairs) {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`${k}:`, leftMargin, y);
    doc.setFont('helvetica', 'normal');
    doc.text(String(v), leftMargin + 102, y, { maxWidth: maxWidth - 102 });
    y += 14;
  }

  if (meta.showFrequencySelector !== false && report.frequencies.length > 0) {
    ensureSpace(18);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.text('Frequencies:', leftMargin, y);
    doc.setFont('helvetica', 'normal');
    doc.text(report.frequencies.join(', '), leftMargin + 102, y);
    y += 16;
  }

  if (meta.layoutMode === 'checklist') {
    const baseSections = getSectionsForReportType(rType);
    const sections =
      filterBySelectedFreq && report.frequencies.length > 0
        ? baseSections.filter((s) =>
            s.applicableFrequencies.some((f) => report.frequencies.includes(f))
          )
        : baseSections;

    for (const sec of sections) {
      ensureSpace(24);
      y += 6;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text(sec.title.toUpperCase(), leftMargin, y);
      y += 14;

      for (const sub of sec.subsections) {
        if (sub.title) {
          ensureSpace(16);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.5);
          doc.text(sub.title, leftMargin + 6, y);
          y += 13;
        }
        for (const item of sub.items) {
          const ans = report.answers[item.id] ? report.answers[item.id].toUpperCase() : '—';
          const lines = doc.splitTextToSize(item.label, maxWidth - 62) as string[];
          ensureSpace(lines.length * 12 + 4);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9);
          doc.text(`[${ans}]`, leftMargin + 6, y);
          doc.setFont('helvetica', 'normal');
          doc.text(lines, leftMargin + 50, y);
          y += lines.length * 11.5 + 3;
        }
      }
    }
  } else {
    const fields = Object.entries(report.customData?.fields || {}).filter(([, v]) => Boolean(v));
    if (fields.length > 0) {
      ensureSpace(22);
      y += 6;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('REPORT FIELD DATA', leftMargin, y);
      y += 14;
      doc.setFontSize(9);
      for (const [k, v] of fields) {
        const cleanKey = k.replace(/^(ag_|ug_|cert_|he_|hf_|pp_|pt_|gen_)/, '').replace(/_/g, ' ');
        const lines = doc.splitTextToSize(`${cleanKey}: ${v}`, maxWidth) as string[];
        ensureSpace(lines.length * 11 + 3);
        doc.setFont('helvetica', 'normal');
        doc.text(lines, leftMargin, y);
        y += lines.length * 11 + 3;
      }
    }
  }

  ensureSpace(40);
  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Comments:', leftMargin, y);
  y += 13;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const commentLines = doc.splitTextToSize(
    report.comments || 'No additional comments recorded.',
    maxWidth
  ) as string[];
  for (const line of commentLines) {
    ensureSpace(13);
    doc.text(line, leftMargin, y);
    y += 12;
  }

  return doc;
}

export async function exportReportToPdf(
  element: HTMLElement | null,
  report: InspectionReport,
  filterBySelectedFreq: boolean,
  options?: ExportPdfOptions
): Promise<ExportPdfResult> {
  const filename = buildSafePdfFilename(report);
  const stationeryDataUrl = await createLightenedStationeryDataUrl();

  if (element) {
    try {
      const captureWidth = Math.max(element.scrollWidth, element.offsetWidth, 880);
      const captureHeight = Math.max(element.scrollHeight, element.offsetHeight);

      // Capture report content with a transparent backdrop so full-bleed
      // stationery renders cleanly underneath on every PDF page
      const canvas = await toCanvas(element, {
        pixelRatio: 2,
        skipFonts: true,
        cacheBust: true,
        width: captureWidth,
        height: captureHeight,
        filter: (node) =>
          !(node instanceof HTMLElement && node.classList.contains('no-print')),
        style: {
          margin: '0',
          marginLeft: '0',
          marginRight: '0',
          maxWidth: 'none',
          width: `${captureWidth}px`,
          backgroundColor: 'transparent',
          boxShadow: 'none',
          boxSizing: 'border-box',
        },
      });

      const canvasCtx = canvas.getContext('2d', { willReadFrequently: true });
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'letter',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const topMargin = stationeryDataUrl ? 54 : 24;
      const bottomMargin = stationeryDataUrl ? 48 : 24;
      const sideMargin = stationeryDataUrl ? 0 : 24;
      const printWidth = pageWidth - sideMargin * 2;
      const printHeight = pageHeight - topMargin - bottomMargin;

      const scaleFactor = printWidth / canvas.width;
      const maxSlicePixelHeight = Math.floor(printHeight / scaleFactor);

      let offsetY = 0;
      let pageIndex = 0;

      while (offsetY < canvas.height) {
        const rawEnd = Math.min(offsetY + maxSlicePixelHeight, canvas.height);
        const breakY =
          rawEnd < canvas.height && canvasCtx
            ? findCleanBreakY(canvasCtx, canvas.width, rawEnd, offsetY)
            : rawEnd;
        const chunkHeight = Math.max(1, breakY - offsetY);

        const pageCanvas = document.createElement('canvas');
        pageCanvas.width = canvas.width;
        pageCanvas.height = chunkHeight;
        const ctx = pageCanvas.getContext('2d');
        if (!ctx) break;
        ctx.clearRect(0, 0, pageCanvas.width, pageCanvas.height);
        ctx.drawImage(
          canvas,
          0,
          offsetY,
          canvas.width,
          chunkHeight,
          0,
          0,
          canvas.width,
          chunkHeight
        );

        const imgData = pageCanvas.toDataURL('image/png');
        const renderedHeight = chunkHeight * scaleFactor;

        if (pageIndex > 0) {
          pdf.addPage();
        }
        if (stationeryDataUrl) {
          pdf.addImage(stationeryDataUrl, 'JPEG', 0, 0, pageWidth, pageHeight);
        }
        pdf.addImage(
          imgData,
          'PNG',
          sideMargin,
          topMargin,
          printWidth,
          renderedHeight,
          undefined,
          'FAST'
        );

        offsetY += chunkHeight;
        pageIndex += 1;
      }

      if (options?.autoPrint) {
        pdf.autoPrint();
      }
      const blobUrl = URL.createObjectURL(pdf.output('blob'));
      pdf.save(filename);
      return { filename, blobUrl };
    } catch {
      // Fall back to clean structured jsPDF vector output
    }
  }

  const fallbackDoc = buildStructuredPdfFallback(
    report,
    filterBySelectedFreq,
    stationeryDataUrl
  );
  if (options?.autoPrint) {
    fallbackDoc.autoPrint();
  }
  const blobUrl = URL.createObjectURL(fallbackDoc.output('blob'));
  fallbackDoc.save(filename);
  return { filename, blobUrl };
}
