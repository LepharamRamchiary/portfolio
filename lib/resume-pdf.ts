import { portfolioData } from '@/data/portfolio';

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function generateResumePdfBlob(): Blob {
  const { profile, experiences, skillCategories, education, projects, achievements } =
    portfolioData;

  const commands: string[] = [];
  let y = 752;
  const left = 50;

  const drawText = (
    text: string,
    font: 'F1' | 'F2',
    size: number,
    x: number,
    yPos: number,
    color = '0.09 0.09 0.11'
  ) => {
    commands.push(
      `BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${yPos} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number) => {
    commands.push(`0.85 0.85 0.88 RG 0.7 w ${left} ${yPos} m 562 ${yPos} l S`);
  };

  // Header
  drawText(profile.name, 'F2', 20, left, y, '0.05 0.05 0.07');
  y -= 18;
  drawText(profile.title, 'F2', 11, left, y, '0.15 0.39 0.92');
  y -= 15;
  drawText(
    `${profile.location}  |  ${profile.email}  |  ${profile.phone}`,
    'F1',
    9,
    left,
    y,
    '0.35 0.35 0.40'
  );
  y -= 10;
  drawRule(y);
  y -= 18;

  // Summary
  drawText('PROFESSIONAL SUMMARY', 'F2', 9.5, left, y, '0.15 0.39 0.92');
  y -= 14;
  for (const line of wrapText(profile.heroIntro, 94)) {
    drawText(line, 'F1', 9.5, left, y);
    y -= 13;
  }
  y -= 8;

  // Experience
  drawText('PROFESSIONAL EXPERIENCE', 'F2', 9.5, left, y, '0.15 0.39 0.92');
  y -= 14;
  for (const exp of experiences) {
    drawText(`${exp.position} - ${exp.company}`, 'F2', 10, left, y);
    drawText(exp.period, 'F1', 9, 490, y, '0.35 0.35 0.40');
    y -= 13;
    drawText(exp.location, 'F1', 8.5, left, y, '0.40 0.40 0.45');
    y -= 13;
    for (const item of exp.responsibilities.slice(0, 3)) {
      const wrapped = wrapText(`- ${item}`, 92);
      for (const line of wrapped) {
        drawText(line, 'F1', 9, left + 8, y);
        y -= 12;
      }
    }
    y -= 6;
  }

  // Skills
  drawText('TECHNICAL SKILLS', 'F2', 9.5, left, y, '0.15 0.39 0.92');
  y -= 14;
  for (const cat of skillCategories) {
    const lineText = `${cat.title}: ${cat.skills.join(', ')}`;
    for (const line of wrapText(lineText, 94)) {
      drawText(line, 'F1', 9, left, y);
      y -= 12.5;
    }
  }
  y -= 8;

  // Projects
  drawText('KEY PROJECTS', 'F2', 9.5, left, y, '0.15 0.39 0.92');
  y -= 14;
  for (const proj of projects.slice(0, 3)) {
    drawText(`${proj.title} (${proj.year})`, 'F2', 9.5, left, y);
    y -= 12;
    for (const line of wrapText(proj.summary, 94)) {
      drawText(line, 'F1', 8.8, left + 8, y);
      y -= 11.5;
    }
    y -= 4;
  }

  // Education & Achievements
  y -= 4;
  drawText('EDUCATION & HIGHLIGHTS', 'F2', 9.5, left, y, '0.15 0.39 0.92');
  y -= 14;
  drawText(
    `${education.degree} in ${education.field} - ${education.institution}, ${education.location} (${education.graduationYear})`,
    'F2',
    9,
    left,
    y
  );
  y -= 14;
  for (const ach of achievements.slice(0, 2)) {
    drawText(`- ${ach.title}: ${ach.description.slice(0, 82)}...`, 'F1', 8.8, left + 8, y);
    y -= 12;
  }

  const streamContent = commands.join('\n');

  const objects: string[] = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj',
    `6 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + '\n';
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadResumePdf(): void {
  const blob = generateResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Lepharam_Ramchiary_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
