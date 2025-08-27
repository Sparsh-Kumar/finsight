import { LooseObject } from './types';

export function cleanData(s?: string): string {
  return (s ?? '')
    .replace(/\u00A0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function pickUrl(el: LooseObject): string {
  if (!el) return '';
  const getAttr = el.getAttribute as ((name: string) => unknown) | undefined;
  const href = getAttr ? getAttr.call(el, 'href') : '';
  const dataUrl = getAttr ? getAttr.call(el, 'data-url') : '';

  let url = '';
  if (typeof href === 'string') {
    url = href;
  } else if (typeof dataUrl === 'string') {
    url = dataUrl;
  }

  return cleanData(url);
}

export function text(el: LooseObject): string {
  const v = el && typeof el.text === 'string' ? el.text : '';
  return cleanData(v);
}

export function cellText(el: LooseObject): string {
  if (!el) return '';
  const raw = (typeof el.text === 'string' ? el.text : undefined)
    ?? (typeof el.textContent === 'string' ? el.textContent : undefined)
    ?? (typeof el.innerText === 'string' ? el.innerText : undefined)
    ?? '';
  return raw.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();
}

export function toNumber(s: string): number | null {
  const t = s.replace(/[₹,%\s]/g, '').replace(/,/g, '');
  if (!t || t === '-' || t === '—') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function cellsOfRow(tr: LooseObject): string[] {
  const children = Array.isArray(tr?.childNodes) ? (tr.childNodes as LooseObject[]) : [];
  const cells = children.filter(
    (n) => n?.nodeType === 1 && (n.tagName === 'th' || n.tagName === 'td'),
  );
  return cells.map((c) => text(c));
}
