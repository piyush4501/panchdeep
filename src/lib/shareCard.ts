import type { CalendarTradition, Language } from './storage';

export type ShareFormat = 'status' | 'square';

export interface ShareCardRow {
  label: string;
  value: string;
}

export interface ShareCardPayload {
  kind: 'panchang' | 'personal' | 'numerology' | 'pair';
  eyebrow: string;
  subtitle: string;
  title: string;
  titleWithName?: string;
  canToggleName: boolean;
  disclaimerLine?: string;
  rows: ShareCardRow[];
  note?: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, curY);
  return curY;
}

let cachedLogoImg: HTMLImageElement | null = null;
let logoLoadStarted = false;

function drawLogoBadge(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  cy: number,
  radius: number
) {
  const size = radius * 2;
  const x = cx - radius;
  const y = cy - radius;
  const corner = Math.round(radius * 0.42);

  ctx.save();
  drawRoundedRect(ctx, x, y, size, size, corner);
  ctx.clip();
  ctx.drawImage(img, x, y, size, size);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#F5D383';
  ctx.lineWidth = 3.5;
  drawRoundedRect(ctx, x - 1, y - 1, size + 2, size + 2, corner + 1);
  ctx.stroke();
  ctx.restore();
}

/**
 * Renders a devotional manuscript-framed PNG share card (9:16 WhatsApp Status or 1:1 Square).
 */
export function renderShareCardToCanvas(
  canvas: HTMLCanvasElement,
  payload: ShareCardPayload,
  format: ShareFormat,
  includeName: boolean,
  lang: Language,
  tradition: CalendarTradition
): void {
  const isStatus = format === 'status';
  const W = 1080;
  const H = isStatus ? 1920 : 1080;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Warm sandalwood cream parchment base (never stark white)
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#FBF3E5');
  bg.addColorStop(0.55, '#F4E6CE');
  bg.addColorStop(1, '#EAD6B6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Kumkum Maroon Arch Header Band
  const bandH = isStatus ? 370 : 258;
  const headerGrad = ctx.createLinearGradient(0, 0, 0, bandH);
  headerGrad.addColorStop(0, '#5A0E17');
  headerGrad.addColorStop(1, '#741621');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(42, 42, W - 84, bandH);

  // Double manuscript outer & antique gold inner border
  ctx.strokeStyle = '#741621';
  ctx.lineWidth = 8;
  ctx.strokeRect(42, 42, W - 84, H - 84);
  ctx.strokeStyle = '#C99D44';
  ctx.lineWidth = 3;
  ctx.strokeRect(58, 58, W - 116, H - 116);

  // Ornamental gold corner squares
  const corners = [
    [68, 68],
    [W - 92, 68],
    [68, H - 92],
    [W - 92, H - 92],
  ];
  ctx.strokeStyle = '#E6BE67';
  ctx.lineWidth = 2.5;
  corners.forEach(([cx, cy]) => {
    ctx.strokeRect(cx, cy, 24, 24);
  });

  // Official Panchdeep Emblem + Auspicious Header Text
  const logoRadius = isStatus ? 56 : 44;
  const logoCx = isStatus ? 176 : 164;
  const logoCy = 42 + bandH / 2;

  if (cachedLogoImg && cachedLogoImg.complete && cachedLogoImg.naturalWidth > 0) {
    drawLogoBadge(ctx, cachedLogoImg, logoCx, logoCy, logoRadius);
  } else if (typeof Image !== 'undefined' && !logoLoadStarted) {
    logoLoadStarted = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      cachedLogoImg = img;
      renderShareCardToCanvas(canvas, payload, format, includeName, lang, tradition);
    };
    img.src = '/icon-512.png';
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5D383';
  ctx.font = '700 40px "Cormorant Garamond", "Tiro Devanagari Hindi", Georgia, serif';
  ctx.fillText('ॐ · शुभम्', W / 2, isStatus ? 138 : 114);

  ctx.fillStyle = '#FFF8EA';
  ctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(lang === 'hi' ? 'पंचदीप · Panchdeep' : 'Panchdeep · पंचदीप', W / 2, isStatus ? 222 : 182);

  ctx.fillStyle = '#EFE1C6';
  ctx.font = '500 26px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(payload.subtitle, W / 2, isStatus ? 286 : 234);

  // Subtle gold hairline under band
  ctx.strokeStyle = '#CFA146';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(42, 42 + bandH);
  ctx.lineTo(W - 42, 42 + bandH);
  ctx.stroke();

  // Main Sandalwood Manuscript Card
  const cardTop = 42 + bandH + (isStatus ? 62 : 34);
  const cardH = isStatus ? 1140 : 548;
  ctx.fillStyle = '#FDF8EE';
  drawRoundedRect(ctx, 96, cardTop, W - 192, cardH, 24);
  ctx.fill();
  ctx.strokeStyle = '#C99D44';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  let curY = cardTop + (isStatus ? 88 : 64);

  ctx.fillStyle = '#C85E12';
  ctx.font = '600 28px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(payload.eyebrow, W / 2, curY);

  curY += isStatus ? 68 : 52;
  ctx.fillStyle = '#261611';
  ctx.font = isStatus
    ? '700 54px "Cormorant Garamond", "Tiro Devanagari Hindi", Georgia, serif'
    : '700 44px "Cormorant Garamond", "Tiro Devanagari Hindi", Georgia, serif';
  const headline =
    includeName && payload.titleWithName ? payload.titleWithName : payload.title;
  curY = wrapCanvasText(ctx, headline, W / 2, curY, W - 260, isStatus ? 62 : 52);

  if (payload.disclaimerLine) {
    curY += 34;
    ctx.fillStyle = '#945208';
    ctx.font = '600 23px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(payload.disclaimerLine, W / 2, curY);
  }

  // Structured almanac data rows
  curY += isStatus ? 66 : 42;
  const rowStep = isStatus ? 108 : 70;
  for (let i = 0; i < payload.rows.length; i++) {
    const r = payload.rows[i];
    if (i > 0) {
      ctx.strokeStyle = '#DECBA9';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(156, curY - (isStatus ? 48 : 34));
      ctx.lineTo(W - 156, curY - (isStatus ? 48 : 34));
      ctx.stroke();
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = '#5F473B';
    ctx.font = '500 27px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(r.label, 160, curY);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#261611';
    ctx.font = '700 29px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(r.value, W - 160, curY);

    curY += rowStep;
  }

  if (payload.note) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#5F473B';
    ctx.font = isStatus
      ? 'italic 32px "Cormorant Garamond", "Tiro Devanagari Hindi", Georgia, serif'
      : 'italic 24px "Cormorant Garamond", "Tiro Devanagari Hindi", Georgia, serif';
    wrapCanvasText(ctx, payload.note, W / 2, curY + (isStatus ? 44 : 12), W - 280, 42);
  }

  // Footer credit & active tradition
  ctx.textAlign = 'center';
  ctx.fillStyle = '#741621';
  ctx.font = '600 26px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(
    lang === 'hi'
      ? 'पंचदीप — परिवार का पावन दैनिक पंचांग व अंक कैलेंडर'
      : "Panchdeep — Your family's sacred daily panchang & calendar",
    W / 2,
    H - 114
  );

  const tradText =
    tradition === 'amant'
      ? lang === 'hi'
        ? 'अमांत परंपरा · लाहिड़ी अयनांश'
        : 'Amant Tradition · Lahiri Ayanamsa'
      : lang === 'hi'
        ? 'पूर्णिमांत परंपरा · लाहिड़ी अयनांश'
        : 'Purnimant Tradition · Lahiri Ayanamsa';

  ctx.fillStyle = '#7E6254';
  ctx.font = '500 22px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(tradText, W / 2, H - 78);
}
