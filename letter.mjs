const PAGE_WIDTH = 700;
const PAGE_HEIGHT = 990;
const PRINT_SCALE = 3;
const PRACTICE = 'KLINIK CASTLE DOOM';
const DOCTOR = 'dr. Victor von Doom';
const FONT = '"Times New Roman", "Liberation Serif", serif';
export const LETTER_FONT_SIZE = 12 * 25.4 * PAGE_WIDTH / (72 * 210);
const TEXT_FIELDS = {
  name: ['nama', 100],
  occupation: ['pekerjaan', 100],
  address: ['detail alamat', 220],
  province: ['provinsi', 80],
  regency: ['kabupaten atau kota', 80],
  district: ['kecamatan', 80],
  village: ['desa atau kelurahan', 80],
};

const jakartaDate = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
});

export function formatJakartaDate(date = new Date()) {
  return jakartaDate.format(date);
}

function readInteger(value) {
  const text = String(value ?? '').trim();
  return /^\d+$/.test(text) ? Number(text) : NaN;
}

export function validateLetter(values) {
  const errors = {};
  const data = {};

  for (const [key, [label, limit]] of Object.entries(TEXT_FIELDS)) {
    const value = String(values[key] ?? '').trim();
    if (!value) {
      errors[key] = `Masukkan ${label}.`;
    } else if (value.length > limit) {
      errors[key] = `Masukkan ${label} hingga ${limit} karakter.`;
    }
    data[key] = value.replace(/\s+/g, ' ');
  }

  data.address = [data.address, data.village, data.district, data.regency, data.province]
    .filter(Boolean).join(', ');

  data.age = readInteger(values.age);
  if (!Number.isSafeInteger(data.age) || data.age < 0 || data.age > 130) {
    errors.age = 'Masukkan umur dalam bilangan bulat 0–130.';
  }
  data.days = readInteger(values.days);
  if (!Number.isSafeInteger(data.days) || data.days < 1) {
    errors.days = 'Masukkan jumlah hari dalam bilangan bulat, minimal 1.';
  }
  return { data, errors };
}

export function wrapText(text, width, measure) {
  const lines = [];
  for (const paragraph of text.split('\n')) {
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (measure(candidate) <= width) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      line = '';
      for (const character of word) {
        if (line && measure(line + character) > width) {
          lines.push(line);
          line = '';
        }
        line += character;
      }
    }
    lines.push(line);
  }
  return lines;
}

function rule(ctx, x1, y, x2, weight) {
  ctx.lineWidth = weight;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
}

function drawEmblem(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#173e2a';
  ctx.strokeStyle = ctx.fillStyle;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(35, 35, 33.6, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.fill(new Path2D('M 21 14 L 23 27 L 33 38 L 22 55 L 19 43 L 10 32 Z'));
  ctx.fill(new Path2D('M 49 14 L 47 27 L 37 38 L 48 55 L 51 43 L 60 32 Z'));
  ctx.fill(new Path2D('M 35 39 L 39 48 H 31 Z'));
  ctx.restore();
}

function drawSignature(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#252c39';
  ctx.lineWidth = 1.65;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(new Path2D(
    'M 0 23 C 13 3 21 1 23 12 L 23 34 Q 38 13 54 0 ' +
    'M 40 25 Q 47 19 46 30 Q 54 26 61 16 ' +
    'M 65 34 L 84 5 C 92 -6 108 0 110 11 C 113 25 94 31 78 30 ' +
    'M 102 28 Q 120 12 119 22 Q 119 33 110 30 Q 109 24 118 21 ' +
    'M 119 28 Q 134 11 132 23 Q 132 32 124 29 Q 123 24 131 22 ' +
    'M 132 27 Q 148 12 144 25 Q 158 12 154 24 Q 150 32 170 18 ' +
    'M 33 40 Q 96 31 158 33 Q 176 34 187 27'
  ));
  ctx.restore();
}

export function drawLetter(canvas, letter) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Canvas tidak tersedia.');
  ctx.setTransform(canvas.width / PAGE_WIDTH, 0, 0, canvas.height / PAGE_HEIGHT, 0, 0);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT);
  ctx.fillStyle = '#141414';
  ctx.strokeStyle = '#141414';
  ctx.textBaseline = 'alphabetic';

  const center = PAGE_WIDTH / 2;
  const left = 79;
  const right = 621;
  const normal = `${LETTER_FONT_SIZE}px ${FONT}`;
  const bold = `bold ${normal}`;

  drawEmblem(ctx, left + 20, 60);
  ctx.textAlign = 'center';
  ctx.font = bold;
  const headerCenter = center + 22;
  ctx.fillText(PRACTICE, headerCenter, 80);
  ctx.font = normal;
  ctx.fillText(DOCTOR, headerCenter, 101);
  ctx.fillText('Doomstadt, Latveria', headerCenter, 122);
  rule(ctx, left, 157, right, 1);
  rule(ctx, left, 161, right, 2);

  const title = 'SURAT KETERANGAN SAKIT';
  ctx.font = bold;
  ctx.fillText(title, center, 208);
  const titleWidth = ctx.measureText(title).width;
  rule(ctx, center - titleWidth / 2, 212, center + titleWidth / 2, .7);
  ctx.font = normal;
  ctx.fillText(`Nomor: ${letter?.number ?? '........................'}`, center, 233);

  const colon = 178;
  const valueStart = 192;
  const fields = [
    ['Nama', letter?.name],
    ['Umur', letter ? `${letter.age} tahun` : ''],
    ['Pekerjaan', letter?.occupation],
    ['Alamat', letter?.address],
  ];
  const paragraphs = [
    'Berdasarkan hasil pemeriksaan, yang bersangkutan dinyatakan sakit dan memerlukan istirahat selama ' +
      `${letter?.days ?? '........'} hari.`,
    'Demikian surat keterangan ini dibuat untuk dipergunakan sebagaimana mestinya.',
  ];

  const measure = (text) => ctx.measureText(text).width;
  const fieldLines = fields.map(([, value]) => wrapText(value ?? '', right - valueStart, measure));
  const paragraphLines = paragraphs.map((paragraph) => wrapText(paragraph, right - left, measure));
  const lineCount = [...fieldLines, ...paragraphLines].reduce((count, lines) => count + lines.length, 0);
  const compact = lineCount * 16 > 395;
  const detailsY = compact ? 306 : 330;
  const fieldGap = compact ? 4 : 8;
  const bodyGap = compact ? 8 : 16;
  const paragraphGap = compact ? 8 : 12;
  const signatureGap = compact ? 18 : 26;
  const signatureHeight = 107;
  const lastBaseline = compact ? 960 : 930;
  const lineBudget = lastBaseline - detailsY - fields.length * fieldGap - bodyGap
    - paragraphs.length * paragraphGap - signatureGap - signatureHeight;
  // Keep the selected 12 pt font size even when a long address needs tighter spacing.
  const lineHeight = Math.min(22, Math.floor(lineBudget / lineCount));
  let y = compact ? 270 : 286;
  ctx.textAlign = 'left';
  ctx.fillText('Yang bertanda tangan di bawah ini menerangkan bahwa:', left, y);
  y = detailsY;
  for (const [index, [label, value]] of fields.entries()) {
    ctx.fillText(label, left, y);
    ctx.fillText(':', colon, y);
    if (!value) {
      ctx.setLineDash([1, 3]);
      rule(ctx, valueStart, y + 3, right, .7);
      ctx.setLineDash([]);
    }
    for (const line of fieldLines[index]) {
      ctx.fillText(line, valueStart, y);
      y += lineHeight;
    }
    y += fieldGap;
  }

  y += bodyGap;
  for (const lines of paragraphLines) {
    for (const line of lines) {
      ctx.fillText(line, left, y);
      y += lineHeight;
    }
    y += paragraphGap;
  }

  const signX = 416;
  const signY = Math.max(639, y + signatureGap);
  ctx.fillText(`Doomstadt, ${letter?.date ?? '....................'}`, signX, signY);
  ctx.fillText('Pemeriksa', signX, signY + 22);
  drawSignature(ctx, signX, signY + 39);
  ctx.font = bold;
  ctx.fillText(DOCTOR, signX, signY + 103);
  rule(ctx, signX, signY + signatureHeight, signX + ctx.measureText(DOCTOR).width, .7);
}

// 2100 × 2970 pixels at 100 pixels/cm maps to 210 × 297 mm.
export function setJpegPrintDensity(jpeg) {
  const app0 = Uint8Array.of(255, 224, 0, 16, 74, 70, 73, 70, 0, 1, 1, 2, 0, 100, 0, 100, 0, 0);
  if (jpeg[0] !== 255 || jpeg[1] !== 216) throw new Error('Data JPEG tidak valid.');

  for (let offset = 2; offset + 3 < jpeg.length && jpeg[offset] === 255;) {
    const marker = jpeg[offset + 1];
    if (marker === 218 || marker === 217) break;
    const length = (jpeg[offset + 2] << 8) + jpeg[offset + 3];
    if (length < 2 || offset + 2 + length > jpeg.length) break;
    if (marker === 224 && length >= 16 && app0.slice(4, 9).every((byte, i) => jpeg[offset + 4 + i] === byte)) {
      jpeg.set(app0.subarray(11, 16), offset + 11);
      return jpeg;
    }
    offset += 2 + length;
  }

  const withDensity = new Uint8Array(jpeg.length + app0.length);
  withDensity.set(jpeg.subarray(0, 2));
  withDensity.set(app0, 2);
  withDensity.set(jpeg.subarray(2), 2 + app0.length);
  return withDensity;
}

export async function createLetterImage(data) {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_WIDTH * PRINT_SCALE;
  canvas.height = PAGE_HEIGHT * PRINT_SCALE;
  const number = `DOOM-${String(Math.floor(Math.random() * 1_000_000)).padStart(6, '0')}`;
  drawLetter(canvas, { ...data, number, date: formatJakartaDate() });
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', .93));
  if (!blob || blob.type !== 'image/jpeg') throw new Error('JPEG tidak tersedia.');

  const jpeg = setJpegPrintDensity(new Uint8Array(await blob.arrayBuffer()));
  return new Blob([jpeg], { type: 'image/jpeg' });
}
