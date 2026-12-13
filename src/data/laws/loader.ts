// Offline law texts. Each JSON is bundled into the app so search works with no
// network. Source: Turkish legislation dataset; the authoritative text is always
// mevzuat.gov.tr — surfaced as a disclaimer in the UI.
export interface LawArticle {
  no: string;
  text: string;
  /** Maddenin resmî kenar başlığı (ör. "Aşırı ifa güçlüğü"). Temel kanunlarda mevcut. */
  title?: string;
  /** Kanun sistematiğindeki bölüm yolu (ör. "Kira Sözleşmesi › Genel Hükümler"). */
  section?: string;
}
export interface LawFile {
  short: string;
  name: string;
  source: string;
  articles: LawArticle[];
}
export interface LawIndexEntry {
  short: string;
  name: string;
  slug: string;
  count: number;
}

import indexJson from './index.json';

// Static require map (Metro can't do dynamic require paths).
const FILES: Record<string, () => LawFile> = {
  'turk-ceza': () => require('./turk-ceza.json') as LawFile,
  'turk-medeni': () => require('./turk-medeni.json') as LawFile,
  'turk-borclar': () => require('./turk-borclar.json') as LawFile,
  'hmk': () => require('./hmk.json') as LawFile,
  'cmk': () => require('./cmk.json') as LawFile,
  'ttk': () => require('./ttk.json') as LawFile,
  'is-kanunu': () => require('./is-kanunu.json') as LawFile,
  'iik': () => require('./iik.json') as LawFile,
  'iyuk': () => require('./iyuk.json') as LawFile,
  'tuketici': () => require('./tuketici.json') as LawFile,
  'is-mahkemeleri': () => require('./is-mahkemeleri.json') as LawFile,
  'avukatlik': () => require('./avukatlik.json') as LawFile,
  'sgk': () => require('./sgk.json') as LawFile,
  'kamulastirma': () => require('./kamulastirma.json') as LawFile,
  'amme': () => require('./amme.json') as LawFile,
  'aym': () => require('./aym.json') as LawFile,
  'ailenin-korunmasi': () => require('./ailenin-korunmasi.json') as LawFile,
  'arabuluculuk': () => require('./arabuluculuk.json') as LawFile,
  'bankacilik': () => require('./bankacilik.json') as LawFile,
  'bilgi-edinme': () => require('./bilgi-edinme.json') as LawFile,
  'cek': () => require('./cek.json') as LawFile,
  'cevre': () => require('./cevre.json') as LawFile,
  'cocuk-koruma': () => require('./cocuk-koruma.json') as LawFile,
  'dernekler': () => require('./dernekler.json') as LawFile,
  'dmk': () => require('./dmk.json') as LawFile,
  'fsek': () => require('./fsek.json') as LawFile,
  'imar': () => require('./imar.json') as LawFile,
  'infaz': () => require('./infaz.json') as LawFile,
  'kabahatler': () => require('./kabahatler.json') as LawFile,
  'kadastro': () => require('./kadastro.json') as LawFile,
  'kamu-ihale-sozlesme': () => require('./kamu-ihale-sozlesme.json') as LawFile,
  'kamu-ihale': () => require('./kamu-ihale.json') as LawFile,
  'kat-mulkiyeti': () => require('./kat-mulkiyeti.json') as LawFile,
  'kentsel-donusum': () => require('./kentsel-donusum.json') as LawFile,
  'kooperatifler': () => require('./kooperatifler.json') as LawFile,
  'kvkk': () => require('./kvkk.json') as LawFile,
  'noterlik': () => require('./noterlik.json') as LawFile,
  'nufus': () => require('./nufus.json') as LawFile,
  'sendikalar': () => require('./sendikalar.json') as LawFile,
  'sermaye-piyasasi': () => require('./sermaye-piyasasi.json') as LawFile,
  'sigortacilik': () => require('./sigortacilik.json') as LawFile,
  'sinai-mulkiyet': () => require('./sinai-mulkiyet.json') as LawFile,
  'tebligat': () => require('./tebligat.json') as LawFile,
  'trafik': () => require('./trafik.json') as LawFile,
  'uyusmazlik': () => require('./uyusmazlik.json') as LawFile,
};

export const LAW_INDEX = indexJson as LawIndexEntry[];

export function loadLaw(slug: string): LawFile | null {
  const f = FILES[slug];
  return f ? f() : null;
}

/**
 * Kanun metnini KULLANIMA HAZIR hâle getirir.
 *
 * NATİF: kanunlar zaten pakette gömülü, require senkron — yapacak iş yok.
 * WEB: bkz. loader.web.ts, dosya ağdan indirilir. Çağıran kod tek bir
 * arayüz görsün diye burada da var ve hemen çözülür.
 */
export async function ensureLaw(_slug: string): Promise<void> {
  // Natifte kanunlar paketin içinde; yüklenecek bir şey yok.
}

/** Kanun metni şu an bellekte/pakette hazır mı? Natifte her zaman evet. */
export function lawReady(slug: string): boolean {
  return typeof FILES[slug] !== 'undefined';
}
