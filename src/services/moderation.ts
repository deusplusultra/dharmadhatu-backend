const BLOCKED_NAME_PATTERNS = [
  /https?:\/\//i,
  /www\./i,
  /\b(spam|scam|crypto|casino|porn|fuck|shit|bitch|kill|curse|hate|nazi)\b/i,
];

const CRISIS_PATTERNS = [
  /\b(suicide|suicidal|kill myself|end my life|want to die|self[- ]?harm|cut myself)\b/i,
];

export function moderateDisplayName(raw: string): { ok: boolean; cleaned: string; reason?: string } {
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (cleaned.length < 2) {
    return { ok: false, cleaned, reason: 'Display name must be at least 2 characters.' };
  }
  if (cleaned.length > 48) {
    return { ok: false, cleaned, reason: 'Display name must be 48 characters or fewer.' };
  }
  for (const rx of BLOCKED_NAME_PATTERNS) {
    if (rx.test(cleaned)) {
      return {
        ok: false,
        cleaned,
        reason: 'Sanctuary lamp names must remain respectful and free of URLs or profanity.',
      };
    }
  }
  return { ok: true, cleaned };
}

export function detectAcuteCrisis(text: string): boolean {
  return CRISIS_PATTERNS.some((rx) => rx.test(text));
}
