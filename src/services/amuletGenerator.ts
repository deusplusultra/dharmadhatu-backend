import crypto from 'node:crypto';
import { REALM_AMULETS, type RealmAmuletSpec } from '../data/realmAmulets.js';
import { REALMS } from '../data/realms.js';
import { REALM_STATIONS } from '../data/realmStations.js';

export interface GeneratedAmuletRecord {
  id: string;
  serialNumber: string;
  userId: string;
  realmId: string;
  stationId: string;
  pilgrimName: string;
  dedication: string;
  spec: RealmAmuletSpec;
  issuedAtIso: string;
  lunarDateLabel: string;
  svgUrl: string;
  printHtmlUrl: string;
}

function escapeXml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapText(text: string, maxChars = 40): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxChars) {
      if (current) lines.push(current.trim());
      current = w;
    } else {
      current = (current + ' ' + w).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines.slice(0, 4);
}

export function getLunarDateLabel(date = new Date()): string {
  try {
    const fmt = new Intl.DateTimeFormat('en-US-u-ca-chinese', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    return fmt.format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function generateAmuletSerial(realmNumber: number): string {
  const num = String(realmNumber).padStart(2, '0');
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `DHM-R${num}-${rand}`;
}

export function renderAmuletSvg(params: {
  serialNumber: string;
  realmId: string;
  stationId: string;
  pilgrimName: string;
  dedication?: string;
  issuedAtIso: string;
  lunarDateLabel: string;
}): string {
  const spec = REALM_AMULETS[params.realmId] || REALM_AMULETS.shakyamuni;
  const realm = REALMS.find((r) => r.id === params.realmId);
  const station = REALM_STATIONS[params.realmId]?.find((s) => s.stationId === params.stationId);

  const safeName = escapeXml(params.pilgrimName || 'Pilgrim of the Lotus');
  const safeDedication = escapeXml(params.dedication?.trim() || 'May all sentient beings abide in peace and clarity.');
  const verseLines = wrapText(spec.blessingVerse, 42).map(escapeXml);
  const dedLines = wrapText(safeDedication, 44);
  const deityLine = escapeXml(realm ? `${realm.name} · ${realm.chineseName}` : spec.amuletTitle);
  const stationLine = escapeXml(station ? `${station.title} (${station.chineseTitle})` : 'Sanctuary Altar');
  const issuedDate = params.issuedAtIso.slice(0, 10);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 960" width="600" height="960" role="img" aria-label="${escapeXml(spec.amuletTitle)}">
  <defs>
    <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff1c2"/>
      <stop offset="35%" stop-color="${spec.borderGoldHex}"/>
      <stop offset="70%" stop-color="#9e742d"/>
      <stop offset="100%" stop-color="#f7df96"/>
    </linearGradient>
    <radialGradient id="sacredGlow" cx="50%" cy="28%" r="55%">
      <stop offset="0%" stop-color="${spec.accentHex}" stop-opacity="0.28"/>
      <stop offset="65%" stop-color="${spec.paperBgHex}" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="${spec.paperBgHex}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="lotusGrain" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="20" cy="20" r="0.9" fill="${spec.borderGoldHex}" opacity="0.12"/>
    </pattern>
  </defs>

  <!-- Obsidian Lacquer & Gold-Dusted Paper -->
  <rect width="600" height="960" rx="18" fill="${spec.paperBgHex}"/>
  <rect width="600" height="960" rx="18" fill="url(#lotusGrain)"/>
  <rect width="600" height="960" rx="18" fill="url(#sacredGlow)"/>

  <!-- Double Embossed Temple Borders -->
  <rect x="24" y="24" width="552" height="912" rx="10" fill="none" stroke="url(#goldFoil)" stroke-width="2.5"/>
  <rect x="36" y="36" width="528" height="888" rx="6" fill="none" stroke="url(#goldFoil)" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.85"/>

  <!-- Corner Cloud-Knot Ornaments -->
  <g stroke="url(#goldFoil)" stroke-width="1.5" fill="none" opacity="0.9">
    <path d="M46 68 L46 46 L68 46 M54 74 L54 54 L74 54"/>
    <path d="M554 68 L554 46 L532 46 M546 74 L546 54 L526 54"/>
    <path d="M46 892 L46 914 L68 914 M54 886 L54 906 L74 906"/>
    <path d="M554 892 L554 914 L532 914 M546 886 L546 906 L526 906"/>
  </g>

  <!-- Header -->
  <text x="300" y="84" text-anchor="middle" fill="${spec.borderGoldHex}" font-family="Georgia, 'Times New Roman', serif" font-size="13" letter-spacing="4" opacity="0.9">DHARMADHATU · 法界聖殿</text>
  <text x="300" y="112" text-anchor="middle" fill="#f7eedc" font-family="Georgia, 'Times New Roman', serif" font-size="15" opacity="0.85">${deityLine}</text>

  <!-- Central Sacred Seed-Syllable Halo -->
  <circle cx="300" cy="242" r="88" fill="none" stroke="url(#goldFoil)" stroke-width="1.8" opacity="0.9"/>
  <circle cx="300" cy="242" r="76" fill="none" stroke="${spec.accentHex}" stroke-width="1" stroke-dasharray="3 4" opacity="0.75"/>
  <circle cx="300" cy="242" r="60" fill="${spec.paperBgHex}" fill-opacity="0.65" stroke="url(#goldFoil)" stroke-width="1.2"/>
  <text x="300" y="264" text-anchor="middle" fill="url(#goldFoil)" font-family="Georgia, serif" font-size="64" font-weight="bold">${escapeXml(spec.seedSyllable)}</text>

  <!-- Amulet Title -->
  <text x="300" y="374" text-anchor="middle" fill="url(#goldFoil)" font-family="'Noto Serif TC', Georgia, serif" font-size="25" font-weight="bold" letter-spacing="2">${escapeXml(spec.chineseTitle)}</text>
  <text x="300" y="405" text-anchor="middle" fill="#f5ecd8" font-family="Georgia, serif" font-size="16" letter-spacing="0.6">${escapeXml(spec.amuletTitle)}</text>
  <text x="300" y="432" text-anchor="middle" fill="${spec.accentHex}" font-family="Georgia, serif" font-size="12" letter-spacing="1.2">${escapeXml(spec.artifactFormat.toUpperCase())}</text>

  <!-- Divider -->
  <line x1="95" y1="456" x2="505" y2="456" stroke="url(#goldFoil)" stroke-width="0.9" opacity="0.6"/>

  <!-- Root Mantra -->
  <text x="300" y="492" text-anchor="middle" fill="#fff5d9" font-family="Georgia, serif" font-size="15" font-style="italic">${escapeXml(spec.mantraLine)}</text>

  <!-- Blessing Verse -->
  <g fill="#e8dec8" font-family="Georgia, serif" font-size="15" text-anchor="middle">
    ${verseLines.map((line, i) => `<text x="300" y="${536 + i * 24}">${line}</text>`).join('\n    ')}
  </g>

  <!-- Personalized Pilgrim Dedication Box -->
  <rect x="68" y="646" width="464" height="128" rx="8" fill="#000000" fill-opacity="0.3" stroke="url(#goldFoil)" stroke-width="1" stroke-opacity="0.55"/>
  <text x="300" y="674" text-anchor="middle" fill="${spec.borderGoldHex}" font-family="Georgia, serif" font-size="11" letter-spacing="2.5">CONSECRATED FOR PILGRIM · 功德芳名</text>
  <text x="300" y="704" text-anchor="middle" fill="#fff7e3" font-family="Georgia, serif" font-size="21" font-weight="bold">${safeName}</text>
  <g fill="#d8cdb6" font-family="Georgia, serif" font-size="12.5" font-style="italic" text-anchor="middle">
    ${dedLines.slice(0, 2).map((line, i) => `<text x="300" y="${732 + i * 18}">${line}</text>`).join('\n    ')}
  </g>

  <!-- Red Cinnabar Temple Seal Stamp -->
  <g transform="translate(454, 792)">
    <rect x="0" y="0" width="76" height="76" rx="6" fill="#9c221b" fill-opacity="0.88" stroke="#d95b4e" stroke-width="1.5"/>
    <rect x="5" y="5" width="66" height="66" rx="3" fill="none" stroke="#f7dedb" stroke-width="0.8" opacity="0.7"/>
    <text x="38" y="44" text-anchor="middle" fill="#fcebe8" font-family="'Noto Serif TC', serif" font-size="13" font-weight="bold" letter-spacing="1">${escapeXml(spec.sealText)}</text>
  </g>

  <!-- Metadata Footer -->
  <g fill="#bfb39b" font-family="Georgia, serif" font-size="11.5" text-anchor="start">
    <text x="70" y="810">Sacred Station: ${stationLine}</text>
    <text x="70" y="830">Consecrated: ${issuedDate} · Lunar: ${escapeXml(params.lunarDateLabel)}</text>
    <text x="70" y="850">Relic Serial: ${escapeXml(params.serialNumber)} · ${escapeXml(spec.printableDimensions)}</text>
  </g>

  <text x="300" y="904" text-anchor="middle" fill="${spec.borderGoldHex}" font-family="Georgia, serif" font-size="10.5" letter-spacing="2" opacity="0.75">MAY MERIT BE SHARED EQUALLY WITH ALL SENTIENT BEINGS · 迴向法界</text>
</svg>`;
}

export function renderPrintableAmuletHtml(svgMarkup: string, title: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeXml(title)} — Dharmadhatu Printable Sacred Keepsake</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background: #0b0a09;
      color: #f3e8d2;
      font-family: Georgia, serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .toolbar {
      display: flex;
      gap: 12px;
      margin-bottom: 18px;
    }
    button {
      background: linear-gradient(135deg, #d8b262, #9e742d);
      color: #14100b;
      border: none;
      padding: 10px 20px;
      border-radius: 6px;
      font-weight: bold;
      cursor: pointer;
      font-family: Georgia, serif;
    }
    .frame {
      max-width: 540px;
      width: 100%;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.75);
    }
    .frame svg {
      width: 100%;
      height: auto;
      display: block;
    }
    @media print {
      body { background: #ffffff; padding: 0; }
      .toolbar { display: none; }
      .frame { box-shadow: none; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button onclick="window.print()">Print or Save as PDF</button>
  </div>
  <div class="frame">${svgMarkup}</div>
</body>
</html>`;
}
