import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';
import { UserTicket, Course } from '../types/index';

/**
 * Universal helper to trigger a browser file download from Blob
 */
export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Universal text/plain or markdown/doc download
 */
export function triggerTextDownload(content: string, filename: string, mimeType = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  triggerDownload(blob, filename);
}

/**
 * 1. OFFICIAL ADMISSION TICKET PASS (PDF)
 */
export function downloadTicketPdf(ticket: UserTicket, courseOrEvent?: Course | { title?: string; location?: string; date?: string; venue?: string }): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const green = [30, 118, 55]; // #1e7637
  const darkGreen = [24, 95, 41];
  const darkText = [20, 25, 35];
  const mutedText = [90, 100, 115];

  // Top Header Banner
  doc.setFillColor(green[0], green[1], green[2]);
  doc.rect(0, 0, 210, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('BINPACK SUSTAINABILITY ACADEMY', 15, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('OFFICIAL EVENT ADMISSION PASS', 15, 26);
  doc.text('DIGITAL EVENT TICKET • ADMISSION TIER 1', 15, 33);

  // Ticket Status Pill
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(150, 12, 45, 16, 3, 3, 'F');
  doc.setTextColor(green[0], green[1], green[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('ADMIT ONE', 157, 22);

  // Event Title & Layout Pre-calculation
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  const eventTitle = ticket.eventTitle || courseOrEvent?.title || 'ZWL Live Workshop';
  const splitTitle = doc.splitTextToSize(eventTitle, 166);
  const titleExtraY = Math.max(0, splitTitle.length - 1) * 7;

  const col1Left = 22;
  const col2Left = 110;
  const col1Width = 80; // leaves 8mm clear gutter before col2Left
  const col2Width = 78;
  const gridStartY = 83 + titleExtraY;

  const priceDisplay = ticket.price !== undefined
    ? `R ${ticket.price}`
    : ((ticket as any).pricePaid ? `R ${(ticket as any).pricePaid}` : 'Complimentary / Included');

  const rows: Array<{
    leftLabel: string;
    leftValue: string;
    rightLabel: string;
    rightValue: string;
  }> = [
    {
      leftLabel: 'Attendee Full Name',
      leftValue: ticket.attendeeName || 'Registered Participant',
      rightLabel: 'Ticket / Pass ID',
      rightValue: ticket.ticketNumber || ticket.id || 'BNP-TCK-9482'
    },
    {
      leftLabel: 'Date & Time',
      leftValue: ticket.eventDate || 'Scheduled Cohort Date',
      rightLabel: 'Admission Tier',
      rightValue: ticket.ticketTypeName || (ticket as any).ticketTier || 'Full Delegate Pass'
    },
    {
      leftLabel: 'Venue & Address',
      leftValue: ticket.venue || 'Johannesburg',
      rightLabel: 'City / Region',
      rightValue: ticket.locationCity || 'Johannesburg'
    },
    {
      leftLabel: 'Order Reference',
      leftValue: (ticket as any).orderId || 'BNP-ORD-7721',
      rightLabel: 'Price Paid',
      rightValue: priceDisplay
    }
  ];

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  const measuredRows = rows.map((row) => {
    const leftLines = doc.splitTextToSize(String(row.leftValue), col1Width);
    const rightLines = doc.splitTextToSize(String(row.rightValue), col2Width);
    const maxLines = Math.max(leftLines.length, rightLines.length, 1);
    const rowHeight = 11 + maxLines * 5;
    return { ...row, leftLines, rightLines, rowHeight };
  });

  const totalGridHeight = measuredRows.reduce((sum, r) => sum + r.rowHeight, 0);
  const barcodeY = gridStartY + totalGridHeight + 2;
  const cardHeight = Math.max(155, barcodeY + 32 + 9 - 48);

  // Main Card Area
  doc.setFillColor(250, 252, 250);
  doc.setDrawColor(220, 225, 220);
  doc.roundedRect(15, 48, 180, cardHeight, 4, 4, 'FD');

  // Event Title
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(splitTitle, 22, 60);

  // Sub details
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
  doc.text('ZWL Programme Cohort', 22, 68 + titleExtraY);

  // Divider line
  doc.setDrawColor(230, 235, 230);
  doc.setLineWidth(0.5);
  doc.line(22, 73 + titleExtraY, 188, 73 + titleExtraY);

  // 2-Column Info Grid
  let curY = gridStartY;
  const drawField = (label: string, lines: string[], x: number, y: number) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(green[0], green[1], green[2]);
    doc.text(label.toUpperCase(), x, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(darkText[0], darkText[1], darkText[2]);
    doc.text(lines, x, y + 6);
  };

  measuredRows.forEach((row) => {
    drawField(row.leftLabel, row.leftLines, col1Left, curY);
    drawField(row.rightLabel, row.rightLines, col2Left, curY);
    curY += row.rowHeight;
  });

  // Barcode / QR Simulation Box
  doc.setFillColor(240, 245, 240);
  doc.setDrawColor(200, 215, 200);
  doc.roundedRect(col1Left, barcodeY, 166, 32, 2, 2, 'FD');

  // Draw simulated barcode lines
  doc.setFillColor(30, 30, 30);
  let barX = col1Left + 10;
  const barWidths = [1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 2, 1, 3, 2];
  for (let i = 0; i < barWidths.length; i++) {
    const w = barWidths[i] * 0.9;
    doc.rect(barX, barcodeY + 6, w, 14, 'F');
    barX += w + 1.2;
  }

  // Pass verification string
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(50, 60, 70);
  doc.text(`* ${ticket.ticketNumber || ticket.id} * ADMISSION TICKET *`, col1Left + 10, barcodeY + 26);

  // Instructions Box
  const instructionsTop = Math.max(210, 48 + cardHeight + 7);
  doc.setFillColor(245, 248, 245);
  doc.roundedRect(15, instructionsTop, 180, 52, 3, 3, 'F');
  doc.setDrawColor(green[0], green[1], green[2]);
  doc.setLineWidth(0.8);
  doc.line(15, instructionsTop, 15, instructionsTop + 52); // left accent border

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(darkGreen[0], darkGreen[1], darkGreen[2]);
  doc.text('IMPORTANT ARRIVAL & CHECK-IN INSTRUCTIONS:', 22, instructionsTop + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  const instructions = [
    '1. Present this PDF on your mobile device or bring a printed copy to the registration desk.',
    '2. Photo identification matching the attendee name must be presented at the venue door.',
    '3. Your workshop materials will be issued upon check-in.',
    '4. Quiz scores and certificates unlock after the event.'
  ];
  let insY = instructionsTop + 16;
  instructions.forEach((ins) => {
    doc.text(ins, 22, insY);
    insY += 6;
  });

  // Footer
  const footerTop = Math.max(275, instructionsTop + 60);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
  doc.text('Binpack Academy (Pty) Ltd • info@binpack.co.za • www.binpackacademy.co.za', 15, footerTop);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-ZA', { dateStyle: 'long' })}`, 15, footerTop + 5);

  const cleanNum = (ticket.ticketNumber || ticket.id || 'ticket').replace(/[^a-zA-Z0-9-_]/g, '_');
  doc.save(`Binpack_Ticket_${cleanNum}.pdf`);
}

/**
 * 2. OFFICIAL TAX INVOICE (PDF)
 */
export function downloadInvoicePdf(orderNumber: string, orderData?: {
  items?: Array<{ title: string; price: number; quantity?: number }>;
  total?: number;
  date?: string;
  userName?: string;
  userEmail?: string;
  userCompany?: string;
}): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const green = [30, 118, 55];
  const darkText = [20, 25, 35];
  const mutedText = [100, 110, 120];

  // Header
  doc.setFillColor(green[0], green[1], green[2]);
  doc.rect(0, 0, 210, 32, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('BINPACK ACADEMY (PTY) LTD', 15, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('TAX INVOICE & PROOF OF PAYMENT • VAT REG: 4920284729', 15, 24);

  // Invoice Meta
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`INVOICE: ${orderNumber}`, 15, 44);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
  doc.text(`Issue Date: ${orderData?.date || new Date().toLocaleDateString('en-ZA')}`, 15, 50);
  doc.text('Payment Method: Instant EFT / Secure Card (Paid in Full)', 15, 56);

  // Customer Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  doc.text('BILLED TO:', 120, 44);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(orderData?.userName || 'Customer Account', 120, 50);
  doc.text(orderData?.userEmail || 'registered@domain.com', 120, 55);
  if (orderData?.userCompany) {
    doc.text(orderData.userCompany, 120, 60);
  }

  // Table Header
  const tableY = 70;
  doc.setFillColor(240, 245, 240);
  doc.rect(15, tableY, 180, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(green[0], green[1], green[2]);
  doc.text('DESCRIPTION', 20, tableY + 5.5);
  doc.text('QTY', 120, tableY + 5.5);
  doc.text('UNIT PRICE (ZAR)', 140, tableY + 5.5);
  doc.text('TOTAL (ZAR)', 175, tableY + 5.5);

  // Line items
  const items = orderData?.items?.length
    ? orderData.items
    : [{ title: 'ZWL Zero Waste To Landfill Cohort Workshop & Toolkit Vault', price: 4500, quantity: 1 }];

  let itemY = tableY + 14;
  let subtotal = 0;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);

  items.forEach((item) => {
    const qty = item.quantity || 1;
    const lineTotal = item.price * qty;
    subtotal += lineTotal;

    const splitTitle = doc.splitTextToSize(item.title, 95);
    doc.text(splitTitle, 20, itemY);
    doc.text(String(qty), 123, itemY);
    doc.text(`R ${item.price.toLocaleString('en-ZA')}`, 140, itemY);
    doc.text(`R ${lineTotal.toLocaleString('en-ZA')}`, 175, itemY);

    itemY += Math.max(8, splitTitle.length * 5);
  });

  // Totals Area
  itemY += 6;
  doc.setDrawColor(220, 220, 220);
  doc.line(15, itemY, 195, itemY);
  itemY += 8;

  const vat = subtotal * 0.15;
  const grandTotal = subtotal + vat;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Subtotal (excl VAT):', 120, itemY);
  doc.text(`R ${subtotal.toLocaleString('en-ZA')}`, 175, itemY);

  itemY += 6;
  doc.text('VAT (15%):', 120, itemY);
  doc.text(`R ${vat.toLocaleString('en-ZA')}`, 175, itemY);

  itemY += 8;
  doc.setFillColor(240, 248, 240);
  doc.rect(115, itemY - 5, 80, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(green[0], green[1], green[2]);
  doc.text('GRAND TOTAL PAID:', 120, itemY + 1.5);
  doc.text(`R ${grandTotal.toLocaleString('en-ZA')}`, 175, itemY + 1.5);

  doc.save(`Tax_Invoice_${orderNumber.replace(/[^a-zA-Z0-9-_]/g, '_')}.pdf`);
}

/**
 * 3. OFFICIAL CERTIFICATE OF ACCREDITATION (PDF)
 */
export function downloadCertificatePdf(certificate: {
  id?: string;
  studentName: string;
  courseTitle: string;
  issueDate: string;
  credentialId: string;
  score?: number;
  instructor?: string;
}): void {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const green = [30, 118, 55];
  const gold = [185, 140, 40];
  const darkText = [20, 25, 35];

  // Outer Certificate Border
  doc.setDrawColor(green[0], green[1], green[2]);
  doc.setLineWidth(3);
  doc.rect(10, 10, 277, 190);

  // Inner Gold Border
  doc.setDrawColor(gold[0], gold[1], gold[2]);
  doc.setLineWidth(0.8);
  doc.rect(13, 13, 271, 184);

  // Decorative Corner Accents
  doc.setFillColor(gold[0], gold[1], gold[2]);
  doc.rect(13, 13, 12, 12, 'F');
  doc.rect(272, 13, 12, 12, 'F');
  doc.rect(13, 185, 12, 12, 'F');
  doc.rect(272, 185, 12, 12, 'F');

  // Title Banner
  doc.setTextColor(green[0], green[1], green[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('BINPACK SUSTAINABILITY ACADEMY', 148, 38, { align: 'center' });

  doc.setTextColor(gold[0], gold[1], gold[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('ZERO WASTE TO LANDFILL PRACTITIONER PROGRAMME', 148, 46, { align: 'center' });

  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(14);
  doc.text('CERTIFICATE OF COMPLETION', 148, 62, { align: 'center' });

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(11);
  doc.text('This is to officially certify that', 148, 74, { align: 'center' });

  // Recipient Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(green[0], green[1], green[2]);
  doc.text(certificate.studentName || 'Distinguished Participant', 148, 90, { align: 'center' });

  // Underline
  doc.setDrawColor(gold[0], gold[1], gold[2]);
  doc.setLineWidth(1);
  doc.line(60, 94, 236, 94);

  // Achievement Description
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  doc.text('has successfully completed the coursework, applied diagnostic evaluations, and demonstrated competence in:', 148, 105, { align: 'center' });

  // Course Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(20, 25, 35);
  doc.text(certificate.courseTitle, 148, 118, { align: 'center' });

  // Score badge if available
  if (certificate.score !== undefined) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(green[0], green[1], green[2]);
    doc.text(`Comprehensive Assessment Score: ${certificate.score}% • Certification Tier: Associate`, 148, 127, { align: 'center' });
  }

  // Signatures & Details Row
  const sigY = 155;
  doc.setDrawColor(180, 180, 180);
  doc.setLineWidth(0.5);

  // Sig 1
  doc.line(40, sigY, 100, sigY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  doc.text(certificate.instructor || 'Duduzile Ntuli', 70, sigY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('Founder & Circular Economy Lead', 70, sigY + 9, { align: 'center' });

  // Seal in Center
  doc.setDrawColor(gold[0], gold[1], gold[2]);
  doc.setLineWidth(1.5);
  doc.circle(148, sigY, 15);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(gold[0], gold[1], gold[2]);
  doc.text('BINPACK', 148, sigY - 1, { align: 'center' });
  doc.text('ACADEMY', 148, sigY + 3, { align: 'center' });

  // Sig 2
  doc.line(196, sigY, 256, sigY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  doc.text('Binpack ZWL Academy', 226, sigY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('ZWL Programme Facilitation', 226, sigY + 9, { align: 'center' });

  // Footer / Verification Hash
  doc.setFont('courier', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(90, 100, 110);
  doc.text(`Credential ID: ${certificate.credentialId}  •  Issued: ${certificate.issueDate}`, 148, 185, { align: 'center' });

  doc.save(`Binpack_Certificate_${certificate.credentialId.replace(/[^a-zA-Z0-9-_]/g, '_')}.pdf`);
}

/**
 * 4. TOOLKIT ITEM 1: THE GUIDE (PDF)
 */
export function downloadToolkitGuidePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const green = [30, 118, 55];
  const darkText = [20, 25, 35];

  // Title page / Top Banner
  doc.setFillColor(green[0], green[1], green[2]);
  doc.rect(0, 0, 210, 45, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('TOOLKIT ITEM 1: REFERENCE GUIDE', 15, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text('Why Transformation Efforts Fail in Waste & Municipal Management', 15, 28);
  doc.setFontSize(9);
  doc.text('Official Binpack Zero Waste To Landfill (ZWL) Curriculum • Module 1 Foundation', 15, 36);

  let curY = 58;

  const addSection = (title: string, paragraphs: string[]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(green[0], green[1], green[2]);
    doc.text(title, 15, curY);
    curY += 7;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(darkText[0], darkText[1], darkText[2]);

    paragraphs.forEach((p) => {
      const lines = doc.splitTextToSize(p, 180);
      if (curY + lines.length * 5 > 280) {
        doc.addPage();
        curY = 20;
      }
      doc.text(lines, 15, curY);
      curY += lines.length * 5 + 4;
    });
    curY += 3;
  };

  addSection('1. EXECUTIVE SUMMARY & CORE THESIS', [
    'Over 70% of waste diversion, recycling, and circular economy projects fail within 18 months of launch. The primary cause is not technology inadequacy or capital scarcity—it is the fatal sequence error: procuring technological assets before establishing social readiness, regulatory SOPs, and community empathy.',
    'This guide establishes the foundational mental model required for successful municipal and corporate zero waste transformation: People and Process must always precede Technology.'
  ]);

  addSection('2. THE 5 CRITICAL FAILURE TRAPS', [
    'Trap 1: Technology Without Social Readiness. Purchasing expensive biodigesters, compaction vehicles, or sorting conveyors without training community sorting behavior or integrating informal reclaimers leads to underutilization and contamination.',
    'Trap 2: Ambiguous Operational SOPs. Implementing zero waste goals without defining who owns daily sorting inspections, contaminated stream re-routing, or vendor compliance penalties.',
    'Trap 3: Superficial Stakeholder Consultation. Treating community consultation as an announcement rather than uncovering what waste workers and residents actually "Say, Do, Think, and Feel".',
    'Trap 4: Premature Scale. Deploying a city-wide mandate before completing a controlled, measured 90-day pilot that generates baseline cost-per-tonne data.',
    'Trap 5: Disconnected Performance Metrics. Measuring vanity metrics (e.g., number of bins distributed) rather than operational success (diversion percentage, contamination rate, net cost reduction).'
  ]);

  addSection('3. THE 4-PHASE REMEDIATION SEQUENCE', [
    'Phase 1: Discovery & Social Readiness (Weeks 1-6) - Complete Personal Diagnostic & Empathy Mapping.',
    'Phase 2: Policy, SOP & Buy-In (Weeks 7-14) - Formalize accountability and draft the One-Page Motivation.',
    'Phase 3: Controlled 90-Day Pilot (Weeks 15-26) - Test sorting behavior on one facility or municipal ward.',
    'Phase 4: Scaled Rollout & Certification (Weeks 27+) - Expand city-wide and certify practitioners.'
  ]);

  // Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text('© Binpack Sustainability Academy • All Rights Reserved • Toolkit Item 1 of 5', 15, 285);

  doc.save('Toolkit_Item_1_The_Guide.pdf');
}

/**
 * 5. TOOLKIT ITEM 2: PERSONAL READINESS DIAGNOSTIC (EXCEL .xlsx)
 */
export function downloadPersonalReadinessExcel(): void {
  const wb = XLSX.utils.book_new();

  // Sheet 1: Diagnostic Scoring
  const diagnosticData = [
    ['BINPACK SUSTAINABILITY ACADEMY - TOOLKIT ITEM 2'],
    ['Personal & Institutional Readiness Diagnostic for Zero Waste Transformation'],
    ['Scoring Rule: 1 = Completely Absent, 2 = Ad-Hoc / High Risk, 3 = Developing, 4 = Established, 5 = Optimized'],
    [],
    ['Pillar', 'ID', 'Diagnostic Statement', 'Target Benchmark', 'Score (1-5)', 'Risk Status', 'Required Corrective Action'],
    ['People', 'P-01', 'Dedicated, trained project champion assigned with at least 50% protected time', 'Champion with clear mandate', 2, 'HIGH RISK', 'Appoint designated lead with written KPIs'],
    ['People', 'P-02', 'Informal waste reclaimers and on-site staff consulted and included in incentive structure', 'Stakeholder empathy active', 1, 'CRITICAL RISK', 'Execute Toolkit Item 3 Empathy Map before launch'],
    ['People', 'P-03', 'Frontline sorting operators received hands-on material segregation training', 'Trained frontline', 3, 'MODERATE', 'Conduct 2-day practical sorting workshop'],
    ['People', 'P-04', 'Executive leadership/municipal council has approved zero waste targets in writing', 'Formal executive buy-in', 2, 'HIGH RISK', 'Submit Toolkit Item 5 One-Page Motivation'],
    ['Process', 'PR-01', 'Written SOP exists detailing daily contamination inspection and escalation protocols', 'Documented standard SOP', 2, 'HIGH RISK', 'Draft SOP using Module 3 Drafter Tool'],
    ['Process', 'PR-02', 'Baseline audit completed documenting waste generation by stream (tonnes/month)', 'Audited baseline data', 3, 'MODERATE', 'Review 3 months of weighbridge records'],
    ['Process', 'PR-03', 'Contamination threshold penalties and incentives clearly stipulated in contracts', 'Enforceable terms', 1, 'CRITICAL RISK', 'Amend waste service provider agreements'],
    ['Process', 'PR-04', 'Continuous monthly reporting cycle established for diversion rate tracking', 'Monthly dashboard', 2, 'HIGH RISK', 'Implement standardized tracking register'],
    ['Technology', 'T-01', 'Colour-coded bin infrastructure matches national standards and has clear pictorial signage', 'Standardized visual bins', 4, 'ESTABLISHED', 'Maintain bin cleanliness and signage updates'],
    ['Technology', 'T-02', 'Weighing scales or digital logs available on-site for daily stream measurement', 'Calibrated daily scale', 3, 'MODERATE', 'Calibrate digital floor scales monthly'],
    ['Technology', 'T-03', 'Storage area is vermin-proof, covered, secure, and complies with environmental bylaws', 'Compliant holding bay', 2, 'HIGH RISK', 'Upgrade secondary containment and access gate'],
    ['Technology', 'T-04', 'Logistics route optimized for separated collection without co-mingling in truck', 'Dedicated collection truck', 2, 'HIGH RISK', 'Schedule partitioned collection days with carrier'],
    [],
    ['RISK SUMMARY FORMULA:'],
    ['Scores of 1 or 2 represent mandatory blockers that must be resolved in your Module 2 Risk Register before proceeding to pilot.']
  ];

  const ws1 = XLSX.utils.aoa_to_sheet(diagnosticData);
  XLSX.utils.book_append_sheet(wb, ws1, 'Readiness Diagnostic');

  // Sheet 2: Risk Mitigation Matrix
  const riskData = [
    ['BINPACK TOOLKIT ITEM 2 - RISK MITIGATION ACTION PLAN'],
    ['Pillar', 'Issue Identified', 'Root Cause', 'Mitigation Action', 'Owner', 'Target Due Date', 'Status'],
    ['People', 'Informal reclaimers not consulted', 'Historical exclusion', 'Hold town-hall & establish cooperative agreement', 'Project Champion', 'Day 30', 'Open'],
    ['Process', 'No written contamination SOP', 'Informal operating habits', 'Adopt Binpack SOP Template & train line managers', 'Operations Lead', 'Day 45', 'Open'],
    ['Technology', 'Holding bay non-compliant', 'Inadequate containment', 'Install mesh enclosure and secure gate', 'Facility Manager', 'Day 60', 'Open']
  ];
  const ws2 = XLSX.utils.aoa_to_sheet(riskData);
  XLSX.utils.book_append_sheet(wb, ws2, 'Risk Mitigation Plan');

  XLSX.writeFile(wb, 'Toolkit_Item_2_Personal_Readiness_Diagnostic.xlsx');
}

/**
 * 6. TOOLKIT ITEM 3: STAKEHOLDER EMPATHY MATRIX (EXCEL .xlsx)
 */
export function downloadStakeholderMatrixExcel(): void {
  const wb = XLSX.utils.book_new();

  const data = [
    ['BINPACK SUSTAINABILITY ACADEMY - TOOLKIT ITEM 3'],
    ['4-Quadrant Stakeholder Empathy Mapping Matrix for Circular Interventions'],
    [],
    ['Quadrant', 'Stakeholder Group', 'Role in Intervention', 'What They SAY', 'What They DO', 'What They THINK', 'What They FEEL', 'Engagement Strategy & Incentive'],
    [
      'Quadrant 1: Direct Users',
      'Municipal Cleaners & Facility Staff',
      'Primary frontline sorters and bin handlers',
      '"Sorting takes extra time and we do not have enough gloves"',
      'Often co-mingle bins when hurried or unmonitored',
      '"Will management increase my pay for doing this extra work?"',
      'Overworked, overlooked, fearful of reprimands',
      'Provide protective ergonomic gear, sorting training, and monthly recognition bonuses'
    ],
    [
      'Quadrant 1: Direct Users',
      'Informal Waste Reclaimers',
      'Secondary collection and off-site aggregation',
      '"Municipal trucks arrive before we can extract recyclables"',
      'Open bags on curbsides, extract high-value metals/cardboard',
      '"The city wants to take away our daily livelihood"',
      'Vulnerable, suspicious of formal mandates, resilient',
      'Create registered buy-back access hours and safe clean-stream collection points'
    ],
    [
      'Quadrant 2: Decision Makers',
      'Municipal Ward Councillor / Director',
      'Statutory budget approval and political sign-off',
      '"I want to see visible clean streets and positive press before elections"',
      'Delays approvals unless public credit is guaranteed',
      '"Will this project result in voter complaints if collection times change?"',
      'Risk-averse, politically pressured, image-conscious',
      'Provide quarterly public impact stats and highlight community ward job creation'
    ],
    [
      'Quadrant 3: Financiers',
      'Treasury / Corporate ESG Officer',
      'Capital and operational budget allocation',
      '"Show me the net cost-per-tonne diversion and landfill saving"',
      'Scrutinizes procurement invoices line by line',
      '"Too many green pilots never show financial sustainability"',
      'Skeptical of vanity claims, focused on ROI and auditability',
      'Deliver the One-Page Motivation with clear landfill airspace cost avoidance figures'
    ],
    [
      'Quadrant 4: Influencers',
      'Resident Association & Local Businesses',
      'Source-separation compliance and neighborhood watch',
      '"We want recycling bins, but don\'t attract pests to our street"',
      'Frequently mixes plastic film and food scraps in recyclables',
      '"The city is just going to dump it in the same landfill anyway"',
      'Frustrated by inconsistent collection, willing to comply if trust is restored',
      'Send weekly collection transparency updates with photos of diverted clean bales'
    ]
  ];

  const ws = XLSX.utils.aoa_to_sheet(data);
  XLSX.utils.book_append_sheet(wb, ws, 'Stakeholder Empathy Matrix');

  XLSX.writeFile(wb, 'Toolkit_Item_3_Stakeholder_Empathy_Mapping_Template.xlsx');
}

/**
 * 7. TOOLKIT ITEM 4: 4-PHASE PROJECT ROADMAP (EXCEL .xlsx)
 */
export function downloadProjectRoadmapExcel(): void {
  const wb = XLSX.utils.book_new();

  const data = [
    ['BINPACK SUSTAINABILITY ACADEMY - TOOLKIT ITEM 4'],
    ['4-Phase Sequenced Implementation Roadmap Template'],
    ['Golden Rule: People & Process must precede Technology procurement & scaling.'],
    [],
    ['Phase', 'Phase Name', 'Focus Pillar', 'Duration', 'Key Milestones', 'Deliverables Produced', 'Lead Responsible', 'Success Metric'],
    [
      'Phase 1',
      'Discovery & Diagnostic',
      'People & Baseline',
      'Weeks 1 - 4',
      '1. Complete Readiness Diagnostic\n2. Execute Empathy Mapping\n3. Conduct 14-day waste audit',
      'Toolkit Item 2 & 3 Signed Off',
      'Project Champion',
      '100% baseline data recorded; high risks logged'
    ],
    [
      'Phase 2',
      'Policy, SOP & Buy-In',
      'Process & Governance',
      'Weeks 5 - 10',
      '1. Draft institutional SOPs\n2. Secure Executive Motivation approval\n3. Frontline sorting training',
      'Approved SOP + Signed Motivation',
      'Operations Lead',
      'Zero ambiguity in operational roles; executive budget unlocked'
    ],
    [
      'Phase 3',
      'Controlled 90-Day Pilot',
      'Technology & Operations',
      'Weeks 11 - 22',
      '1. Deploy color-coded bin banks\n2. Weekly contamination audits\n3. First bulk offtake collection',
      'Pilot Performance Report',
      'Field Supervisor',
      '>50% diversion rate; contamination <12%'
    ],
    [
      'Phase 4',
      'Scale & Certification',
      'Scale & Evaluation',
      'Weeks 23 - 36',
      '1. City/Facility-wide rollout\n2. Long-term offtake contract\n3. Submit Associate Certification portfolio',
      'Final Audit & ZWL Certification',
      'Project Champion',
      'Cost-neutral waste management; certified team'
    ]
  ];

  const ws = XLSX.utils.aoa_to_sheet(data);
  XLSX.utils.book_append_sheet(wb, ws, '4-Phase Roadmap');

  XLSX.writeFile(wb, 'Toolkit_Item_4_4_Phase_Project_Roadmap_Template.xlsx');
}

/**
 * 8. TOOLKIT ITEM 5: CERTIFICATION PREP CHECKLIST (PDF)
 */
export function downloadCertificationChecklistPdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const green = [30, 118, 55];
  const darkText = [20, 25, 35];

  // Header Banner
  doc.setFillColor(green[0], green[1], green[2]);
  doc.rect(0, 0, 210, 42, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text('TOOLKIT ITEM 5: CERTIFICATION PREPARATION', 15, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('Associate Tier Certification Portfolio Checklist & Grading Rubric', 15, 27);
  doc.setFontSize(8.5);
  doc.text('Binpack Sustainability Academy • ZWL Practitioner Programme', 15, 35);

  let curY = 54;

  const addHeader = (text: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(green[0], green[1], green[2]);
    doc.text(text, 15, curY);
    curY += 7;
  };

  addHeader('1. CERTIFICATION PREREQUISITES');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  const prereqs = [
    '[ ] Full attendance in all 5 Modules (Live in-person or verified interactive stream).',
    '[ ] Minimum 80% passing score on the 10-Question Module Comprehension Quiz.',
    '[ ] Submission of the 5-item practical portfolio deliverables within 60 days of cohort conclusion.'
  ];
  prereqs.forEach((p) => {
    doc.text(p, 18, curY);
    curY += 6;
  });

  curY += 4;
  addHeader('2. MANDATORY PORTFOLIO DELIVERABLES (THE 5 ITEMS)');

  const deliverables = [
    {
      item: 'Deliverable 1: Context & Problem Framing (Toolkit Item 1)',
      desc: '1-2 page diagnostic briefing outlining why prior waste interventions failed in your target facility or municipality.'
    },
    {
      item: 'Deliverable 2: Personal Readiness Diagnostic (Toolkit Item 2)',
      desc: 'Completed 12-point diagnostic scoring spreadsheet with actionable risk mitigation plan for any scores ≤ 2.'
    },
    {
      item: 'Deliverable 3: Stakeholder & Empathy Matrix (Toolkit Item 3)',
      desc: 'Completed 4-quadrant map capturing Direct Users, Decision Makers, Financiers, and Reclaimers.'
    },
    {
      item: 'Deliverable 4: 4-Phase Implementation Roadmap (Toolkit Item 4)',
      desc: 'Sequenced Gantt/Milestone plan proving People and Process precede Technology deployments.'
    },
    {
      item: 'Deliverable 5: Policy / SOP Recommendation & Motivation (Module 3 & 4 Tools)',
      desc: 'Drafted operational SOP with explicit accountability owner and the One-Page Executive Motivation.'
    }
  ];

  deliverables.forEach((d) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 25, 35);
    doc.text(`[ ] ${d.item}`, 18, curY);
    curY += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(90, 100, 110);
    const descLines = doc.splitTextToSize(d.desc, 175);
    doc.text(descLines, 24, curY);
    curY += descLines.length * 4.5 + 4;
  });

  addHeader('3. GRADING RUBRIC & CERTIFICATE ISSUANCE');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(darkText[0], darkText[1], darkText[2]);
  const rubric = [
    '• Portfolio submissions are reviewed by the Binpack facilitation team within 10 business days.',
    '• Submissions achieving a "Proficient" or "Exemplary" grade receive the cryptographically verifiable Digital Badge and physical certificate.',
    '• Incomplete submissions will receive detailed facilitator feedback with 1 revision window.'
  ];
  rubric.forEach((r) => {
    doc.text(r, 18, curY);
    curY += 5.5;
  });

  doc.save('Toolkit_Item_5_Associate_Tier_Certification_Prep_Checklist.pdf');
}

/**
 * 9. POLICY / SOP RECOMMENDATION DRAFT (TEXT / DOC)
 */
export function downloadPolicySopDocument(data: {
  policyTitle?: string;
  sopTitle?: string;
  accountableRole?: string;
  accountablePerson?: string;
  escalationOfficer?: string;
  escalationProtocol?: string;
  scope?: string;
  targetDepartment?: string;
  stakeholderInsight?: string;
  operationalProcedure?: string;
  inspectionFrequency?: string;
  contaminationProcedure?: string;
}): void {
  const title = data.sopTitle || data.policyTitle || 'Daily Zero Waste Source Separation and Contamination Control SOP';
  const role = data.accountablePerson || data.accountableRole || 'Facility Operations Manager / Waste Minimization Champion';
  const department = data.targetDepartment || data.scope || 'All waste generation zones, tenant bins, and central holding docks across facility.';
  const procedure = data.operationalProcedure || data.contaminationProcedure || '1. Any bin found with >10% non-target recyclables is flagged with a yellow contamination tag.\n2. The offending department/tenant is logged in the daily incident register.\n3. The batch is segregated to avoid cross-contaminating clean baled recyclables.\n4. Repeat occurrences trigger formal review with the Accountable Lead.';
  const escalation = data.escalationProtocol || data.escalationOfficer || 'Head of Municipal Environmental Health & Safety / Depot Supervisor';
  const insight = data.stakeholderInsight ? `STAKEHOLDER EMPATHY INSIGHT (Module 2 Input):\n${data.stakeholderInsight}\n\n` : '';

  const content = `================================================================================
BINPACK SUSTAINABILITY ACADEMY - APPLIED OPERATIONAL TOOLKIT
STANDARD OPERATING PROCEDURE (SOP) & POLICY RECOMMENDATION DRAFT
Module 3 Applied Deliverable • Principle 1: Explicit Accountability
================================================================================

TITLE OF SOP / POLICY:
${title}

TARGET DEPARTMENT / OPERATIONAL SCOPE:
${department}

ACCOUNTABLE LEAD (Explicit Owner):
${role}

${insight}OPERATIONAL PROCEDURE & STEP-BY-STEP PROTOCOL:
${procedure}

ESCALATION & EXCEPTION PROTOCOL:
${escalation}

AUTHORIZATION & SIGN-OFF:
Drafted By: Binpack ZWL Participant
Date: ${new Date().toLocaleDateString('en-ZA')}
Status: SUBMITTED FOR EXECUTIVE SIGN-OFF & OPERATIONAL ADOPTION
================================================================================`;

  triggerTextDownload(content, 'Policy_SOP_Recommendation_Draft.txt');
}

/**
 * 10. CASE FOR BUY-IN MOTIVATION (TEXT / DOC)
 */
export function downloadCaseForBuyInDocument(data: {
  projectTitle?: string;
  motivationTitle?: string;
  problemStatement?: string;
  evidenceSource?: string;
  evidenceQuote?: string;
  approachDescription?: string;
  proposedSolution?: string;
  theAsk?: string;
  budgetRequired?: string;
  expectedRoi?: string;
  communityImpact?: string;
}): void {
  const title = data.motivationTitle || data.projectTitle || 'Zero Waste Transformation & Source Separation Implementation';
  const problem = data.problemStatement || 'Current co-mingled disposal leads to high municipal tipping fees, rising contamination penalties, and regulatory non-compliance under national waste diversion legislation.';
  const evidence = (data.evidenceSource || data.evidenceQuote)
    ? `\nANCHORED STATUTORY / AUDIT EVIDENCE:\nSource: ${data.evidenceSource || 'National Waste Management Strategy 2026'}\nQuote/Finding: ${data.evidenceQuote || 'Landfill compliance audits require immediate diversion intervention.'}\n`
    : '';
  const approach = data.approachDescription || data.proposedSolution || 'Deploy structured 3-stream source separation, train frontline handlers, and partner with registered local reclaimers to establish on-site sorting and baling.';
  const ask = data.theAsk || data.budgetRequired || 'Approval of operational change management budget and formal sign-off on reclaimer integration SLA.';

  const content = `================================================================================
BINPACK SUSTAINABILITY ACADEMY - APPLIED OPERATIONAL TOOLKIT
ONE-PAGE EXECUTIVE MOTIVATION: THE CASE FOR BUY-IN
Module 4 Applied Deliverable • Principle 2: Financial & Social Feasibility
================================================================================

PROJECT TITLE / MOTIVATION:
${title}

1. PROBLEM STATEMENT (The Cost of Inaction):
${problem}
${evidence}
2. PROPOSED INTERVENTION & SEQUENCED APPROACH:
${approach}

3. THE ASK / BUDGET REQUIRED:
${ask}

4. PROJECTED FINANCIAL ROI & LANDFILL COST AVOIDANCE:
${data.expectedRoi || 'Estimated 65% diversion will reduce monthly municipal collection and tipping fees by R 8,500/month, resulting in rapid payback.'}

5. SOCIAL & ESG IMPACT:
${data.communityImpact || 'Integrates registered informal reclaimers, creating verifiable green livelihoods and measurable emissions reductions.'}

APPROVAL REQUEST & SIGN-OFF:
Submitted By: Binpack ZWL Participant
Date: ${new Date().toLocaleDateString('en-ZA')}
Decision: [ ] APPROVED   [ ] REVISE   [ ] DECLINED
================================================================================`;

  triggerTextDownload(content, 'Case_For_Buy_In_Executive_Motivation.txt');
}

/**
 * 11. FACILITATOR LESSON SLIDES DECK (PDF)
 */
export function downloadLessonSlidesPdf(lessonTitle: string, moduleTitle: string): void {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const green = [30, 118, 55];
  const dark = [20, 25, 35];

  // Slide 1: Title Slide
  doc.setFillColor(green[0], green[1], green[2]);
  doc.rect(0, 0, 297, 210, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text('BINPACK SUSTAINABILITY ACADEMY', 25, 65);

  doc.setFontSize(14);
  doc.setFont('helvetica', 'normal');
  doc.text(moduleTitle.toUpperCase(), 25, 80);

  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  const splitTitle = doc.splitTextToSize(lessonTitle, 245);
  doc.text(splitTitle, 25, 105);

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text('Official Facilitator Lesson Slide Deck & Practical Exercise Notes', 25, 140);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-ZA')}`, 25, 150);

  // Slide 2: Key Concepts
  doc.addPage();
  doc.setFillColor(248, 250, 248);
  doc.rect(0, 0, 297, 210, 'F');

  doc.setFillColor(green[0], green[1], green[2]);
  doc.rect(0, 0, 297, 24, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(`LESSON OVERVIEW & CORE PRINCIPLES: ${lessonTitle}`, 15, 16);

  doc.setTextColor(dark[0], dark[1], dark[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Key Learning Objectives:', 20, 45);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  const objectives = [
    '1. Understand why traditional waste management paradigms fail without root-cause diagnostic alignment.',
    '2. Execute the corresponding Binpack Toolkit Item on your active workplace or municipal scenario.',
    '3. Prepare your deliverables for formal assessment in the ZWL Associate Certification pathway.',
    '4. Avoid the critical trap of premature technology procurement before people and policy readiness.'
  ];
  let objY = 58;
  objectives.forEach((obj) => {
    doc.text(obj, 25, objY);
    objY += 12;
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Facilitator Discussion Prompts:', 20, 125);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  const prompts = [
    '• "Where has your organization attempted a recycling initiative that stalled, and which pillar was neglected?"',
    '• "Who are the hidden informal stakeholders whose buy-in can make or break your collection stream?"',
    '• "How will you present the financial justification in your One-Page Motivation to skeptical financial directors?"'
  ];
  let promptY = 138;
  prompts.forEach((p) => {
    doc.text(p, 25, promptY);
    promptY += 12;
  });

  doc.save(`Lesson_Slides_${lessonTitle.replace(/[^a-zA-Z0-9-_]/g, '_')}.pdf`);
}

/**
 * 12. MUNICIPAL TOOLKIT ITEM 1: THE MUNICIPAL GUIDE (PDF)
 */
export function downloadMunicipalToolkitGuidePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const green = [30, 118, 55];
  const darkText = [20, 25, 35];

  // Title page / Top Banner
  doc.setFillColor(green[0], green[1], green[2]);
  doc.rect(0, 0, 210, 45, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('MUNICIPAL TOOLKIT ITEM 1: REFERENCE GUIDE', 15, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text('Why Municipal Waste Programmes Stall Without People-Centred Design', 15, 28);
  doc.setFontSize(9);
  doc.text('Binpack Zero Waste To Landfill (ZWL) Curriculum • Practitioner Tier Foundation', 15, 36);

  let curY = 58;

  const addSection = (title: string, paragraphs: string[]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(green[0], green[1], green[2]);
    doc.text(title, 15, curY);
    curY += 7;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(darkText[0], darkText[1], darkText[2]);

    paragraphs.forEach((p) => {
      const lines = doc.splitTextToSize(p, 180);
      if (curY + lines.length * 5 > 280) {
        doc.addPage();
        curY = 20;
      }
      doc.text(lines, 15, curY);
      curY += lines.length * 5 + 4;
    });
    curY += 3;
  };

  addSection('1. THE ZWL EQUATION IN LOCAL GOVERNMENT', [
    'People + Process + Technology = Zero Waste To Landfill.',
    'Across South African local government, capital expenditure on waste equipment regularly stalls within 18 months of launch. Separation-at-source pilots distribute bins to suburban streets only to see them contaminated or ignored; GPS fleet telemetry systems are deployed but ignored by dispatchers; and transfer station equipment sits idle.',
    'The ZWL Equation establishes the core sequencing rule: capital assets and technology introduced before frontline personnel and procedural frameworks are established land on unprepared ground. Technology accelerates an existing process; it cannot substitute for one.'
  ]);

  addSection('2. THE INDEPENDENTLY VERIFIABLE EVIDENCE BASE', [
    '1. AGSA Audit Outcomes (2024-25 MFMA): 97% of inspected municipal landfill sites in South Africa are non-compliant with waste management licences and basic environmental standards.',
    '2. DSI/CSIR Waste RDI Roadmap: 90% of the country’s waste is still sent directly to landfill, missing critical resource recovery and circular job-creation targets.',
    '3. National Waste Management Strategy (NWMS) 2026: Mandates structural transformation rather than ad-hoc equipment procurement.'
  ]);

  addSection('3. THE FOUR COMMON MUNICIPAL FAILURE PATTERNS', [
    'Failure 1: Capex Without Opex. Capital budget is allocated to buy compactor vehicles without budget for maintenance, fuel, or operator training.',
    'Failure 2: Displacing Informal Reclaimers. New collection routes or private contractor tenders shut out established informal waste pickers, sparking immediate community resistance and sabotage.',
    'Failure 3: Diffuse Departmental Accountability. Waste is treated as an environmental issue only, ignoring town planning, supply chain management, and community liaison departments.',
    'Failure 4: Launch-and-Leave. Projects celebrate a ceremonial opening without day-to-day feedback loops to catch route friction.'
  ]);

  addSection('4. THE 4-PHASE MUNICIPAL TRANSFORMATION ROADMAP', [
    'Phase 1: Stakeholder & Policy Alignment (Module 2 & 3 outputs formally signed off).',
    'Phase 2: Training (Depot crews, supervisors, drivers, and informal reclaimers equipped).',
    'Phase 3: Bounded Pilot (Tested in 1 or 2 designated wards with daily feedback loops).',
    'Phase 4: Municipal Scale (Expansion once pilot metrics verify operational stability).'
  ]);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text('© Binpack Academy • Municipal Practitioner Tier • Toolkit Item 1 of 5', 15, 285);

  doc.save('Toolkit_Item_1_Municipal_Guide.pdf');
}

/**
 * 13. MUNICIPAL TOOLKIT ITEM 2: READINESS CHECKLIST (EXCEL .xlsx)
 */
export function downloadMunicipalReadinessExcel(): void {
  const wb = XLSX.utils.book_new();

  const diagnosticData = [
    ['BINPACK SUSTAINABILITY ACADEMY - MUNICIPAL TOOLKIT ITEM 2'],
    ['Municipal Readiness Checklist & Risk Diagnostic Scorecard'],
    ['Scoring Rule: 1 = Completely Absent, 2 = High Risk, 3 = Developing, 4 = Established, 5 = Fully Institutionalised'],
    [],
    ['Pillar', 'ID', 'Diagnostic Statement', 'Target Benchmark', 'Score (1-5)', 'Risk Status', 'Required Corrective Action'],
    ['People', 'M-P1', 'Ward councilors, community leaders, and informal waste pickers actively engaged prior to technical specs', 'Comprehensive stakeholder alignment', 2, 'HIGH RISK', 'Execute Stakeholder Empathy Mapping Clinic'],
    ['People', 'M-P2', 'Municipal truck drivers and depot crew supervisors consulted on route timings and real-world bottlenecks', 'Frontline operational input', 2, 'HIGH RISK', 'Hold driver & loader route consultation session'],
    ['People', 'M-P3', 'Identified who stands to lose income or turf if the circular intervention succeeds as planned', 'Resistance risk mitigated', 1, 'CRITICAL RISK', 'Draft Co-operative Reclaimer Integration Plan'],
    ['Process', 'M-PR1', 'Approved Standard Operating Procedure (SOP) exists for co-operative onboarding and fair compensation', 'Institutionalised SOP in place', 2, 'HIGH RISK', 'Adopt Binpack SOP Template & Council sign-off'],
    ['Process', 'M-PR2', 'Cross-departmental accountability formalised between Waste, Fleet, Finance/SCM, and LED', 'Inter-departmental charter active', 1, 'CRITICAL RISK', 'Convene joint SCM and Waste alignment meeting'],
    ['Process', 'M-PR3', 'Escalation protocol for handling illegal dumping, contamination spikes, and vehicle breakdowns', 'Clear response protocol', 3, 'MODERATE', 'Distribute frontline incident escalation flow-charts'],
    ['Technology', 'M-T1', 'New weighbridge software or route telemetry preceded by trained operational staff', 'Operator readiness verified', 2, 'HIGH RISK', 'Complete depot staff certification before system go-live'],
    ['Technology', 'M-T2', 'Live waste data feeds directly into monthly municipal service delivery and budget oversight reports', 'Automated dashboard reporting', 2, 'HIGH RISK', 'Link weighbridge telemetry to monthly council reports'],
    ['Technology', 'M-T3', 'Projected diversion volumes verifiable against CSIR and NWMS benchmarks rather than vendor claims', 'Verified evidence base', 4, 'ESTABLISHED', 'Maintain audit trail against AGSA standards'],
    [],
    ['ASSESSMENT RULE:'],
    ['Items scoring 2 or below represent mandatory blockers that must be resolved in Modules 2 & 3 before submitting IDP/MTREF budget requests.']
  ];

  const ws1 = XLSX.utils.aoa_to_sheet(diagnosticData);
  XLSX.utils.book_append_sheet(wb, ws1, 'Municipal Readiness Checklist');

  XLSX.writeFile(wb, 'Toolkit_Item_5_Municipal_Readiness_Checklist.xlsx');
}

/**
 * 14. MUNICIPAL TOOLKIT ITEM 3: STAKEHOLDER MANAGEMENT POLICY TEMPLATE (EXCEL .xlsx)
 */
export function downloadMunicipalStakeholderPolicyExcel(): void {
  const wb = XLSX.utils.book_new();

  const data = [
    ['BINPACK SUSTAINABILITY ACADEMY - MUNICIPAL TOOLKIT ITEM 3'],
    ['Municipal Stakeholder Management Policy & Roles Matrix'],
    ['Governance Framework for Inter-Departmental and Reclaimer Co-operation'],
    [],
    ['Stakeholder Category', 'Department / Structure', 'Core Responsibilities', 'Decision-Making Authority', 'Accountable Officer', 'Escalation Channel'],
    ['Executive', 'Mayoral Committee & Council', 'Approve ZWL policy and allocate MTREF budget', 'Full statutory budget approval', 'MMC: Environment & Waste', 'Council Secretariat'],
    ['Operational', 'Waste Management Directorate', 'Daily collections, depot supervision, transfer stations', 'Operational route changes', 'Director of Waste Services', 'Head of Technical Services'],
    ['Support', 'Supply Chain Management (SCM)', 'Tendering and preferential procurement for cooperatives', 'Tender compliance & awards', 'Chief Financial Officer / SCM Lead', 'Accounting Officer / Municipal Manager'],
    ['Community', 'Ward Councilors & Ward Committees', 'Community outreach and contamination monitoring', 'Ward liaison and public meetings', 'Ward Councilor', 'Speaker of Council'],
    ['Informal Sector', 'Registered Reclaimer Cooperatives', 'Separation at source collection and buy-back operations', 'Cooperative executive decisions', 'Cooperative Chairperson', 'Waste Liaison Officer'],
    ['Private Sector', 'Producer Responsibility Orgs (PROs)', 'EPR subsidy collection and infrastructure support', 'Funding allocation per stream', 'PRO Regional Coordinator', 'Departmental Director']
  ];

  const ws = XLSX.utils.aoa_to_sheet(data);
  XLSX.utils.book_append_sheet(wb, ws, 'Stakeholder Policy Matrix');

  XLSX.writeFile(wb, 'Toolkit_Item_2_Stakeholder_Management_Policy_Template.xlsx');
}

/**
 * 15. MUNICIPAL TOOLKIT ITEM 4: CO-OPERATIVE ONBOARDING SOP (DOC / TXT)
 */
export function downloadMunicipalCooperativeSopDoc(): void {
  const content = `================================================================================
BINPACK SUSTAINABILITY ACADEMY - MUNICIPAL OPERATIONAL TOOLKIT
STANDARD OPERATING PROCEDURE (SOP): RECLAIMER & CO-OPERATIVE ONBOARDING
Toolkit Item 3 • Practitioner Tier • Zero Waste To Landfill Local Governance
================================================================================

MUNICIPALITY: [Insert Local Municipality Name]
DIRECTORATE: Waste Management & Environmental Services
EFFECTIVE DATE: ${new Date().toLocaleDateString('en-ZA')}
DOCUMENT CODE: SOP-ZWL-MUNI-003

1. PURPOSE & POLICY OBJECTIVE:
To establish an equitable, transparent, and enforceable procedure for onboarding
informal waste reclaimers and registered circular co-operatives into municipal
waste separation-at-source programmes without displacing existing livelihoods.

2. STATUTORY ALIGNMENT:
- National Waste Management Strategy (NWMS) 2026: Section 4.3 (Informal Sector Integration)
- Municipal Finance Management Act (MFMA) Act 56 of 2003
- Occupational Health and Safety Act (OHSA) Act 85 of 1993

3. NAMED ACCOUNTABILITY (Principle 1):
- Designated Official: Waste & Reclaimer Liaison Officer
- Supervisor: Superintendent of Waste Operations
- Responsible Manager: Director of Waste Management Services

4. 5-STEP ONBOARDING PROCEDURE:
Step 1: Ward Reclaimer Census & Registration
- Identify active reclaimers in target pilot wards.
- Issue digital Binpack biometric reclaimer profile card and safety reflector vest.

Step 2: Occupational Health & PPE Indication
- Complete 4-hour safety and material grading induction.
- Issue mandatory PPE (puncture-resistant gloves, safety boots, high-vis jacket).

Step 3: Route Allocation & Code of Conduct
- Designate dedicated residential collection days preceding general compactor rounds.
- Sign Mutual Code of Conduct (no pavement littering, no bag tearing).

Step 4: Weighbridge Transparency & Direct Payouts
- Municipal buy-back drop-off center records tonnage on calibrated digital scales.
- Instant SMS confirmation sent to reclaimer; electronic payout processed weekly.

Step 5: Contamination Logging & Escalation
- If contamination exceeds 10%, liaison officer conducts on-site coaching within 24 hours.

5. SIGN-OFF & APPROVAL:
Drafted By: __________________________ (Project Champion)
Reviewed By: ________________________ (Legal & SCM Lead)
Approved By: ________________________ (Municipal Manager / Accounting Officer)
================================================================================`;

  triggerTextDownload(content, 'Toolkit_Item_3_Cooperative_Onboarding_SOP.txt');
}

/**
 * 16. MUNICIPAL TOOLKIT ITEM 5: 4-PHASE IMPLEMENTATION ROADMAP (EXCEL .xlsx)
 */
export function downloadMunicipalRoadmapExcel(): void {
  const wb = XLSX.utils.book_new();

  const data = [
    ['BINPACK SUSTAINABILITY ACADEMY - MUNICIPAL TOOLKIT ITEM 5'],
    ['4-Phase Municipal Implementation Roadmap Template'],
    ['Sequencing: Policy Alignment → Workforce Training → Bounded Ward Pilot → Citywide Scale'],
    [],
    ['Phase', 'Phase Title', 'Core Department', 'Duration', 'Gateway Milestones', 'Output Deliverable', 'Accountable Officer', 'Verification Metric'],
    [
      'Phase 1',
      'Stakeholder & Policy Alignment',
      'Waste & Town Planning',
      'Months 1 - 3',
      '1. Council ZWL policy resolution\n2. Reclaimer census completed\n3. SCM framework approved',
      'Council Approved Policy & Roles Matrix',
      'Director of Waste Services',
      '100% ward councilor sign-offs'
    ],
    [
      'Phase 2',
      'Training & Operational Prep',
      'Human Resources & Operations',
      'Months 4 - 6',
      '1. Frontline depot crew SOP walkthroughs\n2. Reclaimer PPE & safety certification\n3. Fleet telemetry calibration',
      'Staff Certification Register',
      'Depot Superintendent',
      '100% staff and reclaimers inducted'
    ],
    [
      'Phase 3',
      'Bounded Ward Pilot',
      'Operations & Communication',
      'Months 7 - 12',
      '1. Launch in 2 pilot wards\n2. Daily 15-minute driver shift debriefs\n3. Bi-weekly contamination tracking',
      'Pilot Evaluation Report',
      'Project Champion',
      '>55% diversion rate; contamination <8%'
    ],
    [
      'Phase 4',
      'Municipal Scale & Council Tabling',
      'Executive Leadership',
      'Months 13 - 24',
      '1. Citywide rollout across remaining wards\n2. Long-term buy-back center contracts\n3. Practitioner Certification portfolio defense',
      'Full Capstone Transformation Report',
      'Accounting Officer / Municipal Manager',
      'AGSA landfill audit compliance; R-savings in tipping fees'
    ]
  ];

  const ws = XLSX.utils.aoa_to_sheet(data);
  XLSX.utils.book_append_sheet(wb, ws, '4-Phase Municipal Roadmap');

  XLSX.writeFile(wb, 'Toolkit_Item_4_4_Phase_Implementation_Roadmap.xlsx');
}

/**
 * 17. COURSE SYLLABUS & FACILITATOR GUIDE (PDF)
 */
export function downloadCourseGuidePdf(course: Course): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const green = [30, 118, 55];
  const dark = [20, 25, 35];

  // Cover Banner
  doc.setFillColor(green[0], green[1], green[2]);
  doc.rect(0, 0, 210, 48, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('BINPACK SUSTAINABILITY ACADEMY', 15, 18);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('COMPREHENSIVE COURSE SYLLABUS & FACILITATOR GUIDE', 15, 28);
  doc.setFontSize(9);
  doc.text('ZWL Practitioner Programme Curriculum', 15, 36);

  let curY = 62;

  // Title
  doc.setTextColor(dark[0], dark[1], dark[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  const titleLines = doc.splitTextToSize(course.title, 180);
  doc.text(titleLines, 15, curY);
  curY += titleLines.length * 6 + 4;

  // Meta
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(80, 90, 100);
  doc.text(`Duration: ${course.durationHours || 20} Hours  •  Modules: ${course.modules?.length || 5}  •  Category: ${course.category}`, 15, curY);
  curY += 10;

  // Description
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(green[0], green[1], green[2]);
  doc.text('COURSE OVERVIEW & SCOPE', 15, curY);
  curY += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(dark[0], dark[1], dark[2]);
  const descLines = doc.splitTextToSize(course.description, 180);
  doc.text(descLines, 15, curY);
  curY += descLines.length * 4.5 + 8;

  // Modules Breakdown
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(green[0], green[1], green[2]);
  doc.text('DETAILED MODULE BREAKDOWN', 15, curY);
  curY += 7;

  if (course.modules) {
    course.modules.forEach((mod, idx) => {
      if (curY > 260) {
        doc.addPage();
        curY = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(20, 25, 35);
      doc.text(`Module ${idx + 1}: ${mod.title}`, 15, curY);
      curY += 5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(90, 100, 110);
      const modLessons = mod.lessons?.map((l) => `• ${l.title} (${l.durationMinutes || 30} mins)`).join('\n') || '';
      const lessonLines = doc.splitTextToSize(modLessons, 175);
      doc.text(lessonLines, 20, curY);
      curY += lessonLines.length * 4.2 + 5;
    });
  }

  doc.save(`Binpack_Course_Guide_${course.title.replace(/[^a-zA-Z0-9-_]/g, '_')}.pdf`);
}
