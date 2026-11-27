export const ACCEPTED_PASSWORDS = ['babe', 'baby', 'may'] as const;

export const DEFAULT_MEDIA = {
  COUPLE_PHOTO_SRC: '/assets/aistudio/IMG_20261127_212939_031_7409135d.jpg',
  SONG_TITLE: 'Sunday Morning',
  SONG_SRC: '/assets/aistudio/Sunday_Morning_bb0a1c23.mp3',
} as const;

export const STORAGE_KEYS = {
  COUPLE_PHOTO: 'yan_may_couple_photo_v1',
  YAN_NOTES: 'yan_may_reply_notes_v1',
} as const;

export function isBlobObjectUrl(url: string | null | undefined): boolean {
  return Boolean(url && url.startsWith('blob:'));
}

export interface YanNote {
  id: string;
  content: string;
  createdAt: string;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/**
 * Validates the lock screen password.
 * Accepts "Babe", "Baby", or "May" (case-insensitive, trimmed).
 */
export function validateDoorPassword(input: string): boolean {
  const normalized = input.trim().toLowerCase();
  if (!normalized) {
    return false;
  }
  return (ACCEPTED_PASSWORDS as readonly string[]).includes(normalized);
}

/**
 * Supports `?autostart=1` query parameter to jump straight to the main view for testing.
 */
export function shouldAutoStartFromSearch(search: string): boolean {
  if (!search) {
    return false;
  }
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

/**
 * Creates a new note if content has non-whitespace characters.
 * Preserves all line breaks, spacing, and unlimited length.
 */
export function createYanNote(content: string, now: Date = new Date()): YanNote | null {
  if (content.trim().length === 0) {
    return null;
  }
  const uniqueSuffix = Math.random().toString(36).slice(2, 8);
  return {
    id: `note_${now.getTime()}_${uniqueSuffix}`,
    content: content.trimEnd(),
    createdAt: now.toISOString(),
  };
}

/**
 * Prepends a validated note to the notes array.
 */
export function addYanNote(
  existingNotes: YanNote[],
  content: string,
  now: Date = new Date(),
): { notes: YanNote[]; added: YanNote | null } {
  const created = createYanNote(content, now);
  if (!created) {
    return { notes: existingNotes, added: null };
  }
  return {
    notes: [created, ...existingNotes],
    added: created,
  };
}

/**
 * Removes a note by id.
 */
export function deleteYanNote(existingNotes: YanNote[], id: string): YanNote[] {
  return existingNotes.filter((note) => note.id !== id);
}

/**
 * Loads persisted notes safely from storage.
 */
export function loadYanNotes(storage: StorageLike | null | undefined): YanNote[] {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(STORAGE_KEYS.YAN_NOTES);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is YanNote =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as YanNote).id === 'string' &&
        typeof (item as YanNote).content === 'string' &&
        typeof (item as YanNote).createdAt === 'string',
    );
  } catch {
    return [];
  }
}

/**
 * Saves notes array to storage. Returns false if storage throws (e.g. quota exceeded).
 */
export function saveYanNotes(storage: StorageLike | null | undefined, notes: YanNote[]): boolean {
  if (!storage) {
    return false;
  }
  try {
    storage.setItem(STORAGE_KEYS.YAN_NOTES, JSON.stringify(notes));
    return true;
  } catch {
    return false;
  }
}

/**
 * Loads persisted couple photo data URL from storage.
 */
export function loadCouplePhoto(storage: StorageLike | null | undefined): string | null {
  if (!storage) {
    return null;
  }
  try {
    const value = storage.getItem(STORAGE_KEYS.COUPLE_PHOTO);
    return value && value.startsWith('data:image/') ? value : null;
  } catch {
    return null;
  }
}

/**
 * Saves or removes couple photo data URL in storage.
 */
export function saveCouplePhoto(
  storage: StorageLike | null | undefined,
  dataUrl: string | null,
): boolean {
  if (!storage) {
    return false;
  }
  try {
    if (dataUrl === null) {
      storage.removeItem(STORAGE_KEYS.COUPLE_PHOTO);
      return true;
    }
    storage.setItem(STORAGE_KEYS.COUPLE_PHOTO, dataUrl);
    return true;
  } catch {
    return false;
  }
}

/**
 * Formats an ISO timestamp for memory card display.
 */
export function formatNoteTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Formats one or more notes into a clean plain-text keepsake export.
 */
export function formatNotesForExport(notes: YanNote[]): string {
  const header = "For Yan's Words 💛 — Yan & May (29.11.2026)\n" + '='.repeat(42);
  if (notes.length === 0) {
    return header;
  }
  const body = notes
    .map((note, idx) => {
      const stamp = formatNoteTimestamp(note.createdAt);
      return `\n\n#${notes.length - idx} · ${stamp}\n${note.content}`;
    })
    .join('\n\n' + '-'.repeat(32));
  return `${header}${body}\n`;
}

/**
 * Cleans an uploaded audio filename for display in the music player.
 */
export function formatAudioFileName(fileName: string): string {
  const cleaned = fileName.trim().replace(/\.(mp3|wav|m4a|ogg|aac|flac)$/i, '');
  return cleaned || 'Our Song';
}

export interface LetterSection {
  id: string;
  lines: string[];
  variant?: 'default' | 'callout' | 'warning' | 'closing';
}

/**
 * Exact Burmese love letter text from May to Yan, preserving every word,
 * quote, punctuation mark, and emoji with airy editorial line breaks.
 */
export const LOVE_LETTER_SECTIONS: LetterSection[] = [
  {
    id: 'opening',
    lines: [
      'အဟမ်းးး',
      '"ဒီLetterကိုဖတ်နေတဲ့အချိန် တစ်ခုခုက ရင်ထဲကျန်ခဲ့ရင်ကောင်းမယ် ဘာကျန်ခဲ့စေချင်လဲဆိုတာက နောက်ဆုံးမှကြည့်ပေါ့နော်"',
    ],
  },
  {
    id: 'notice',
    variant: 'warning',
    lines: ['(သတိ - စာကျော်မဖတ်ရ  စာရှည်ပါမည်)'],
  },
  {
    id: 'flowers-intro',
    lines: [
      'အရင်ကတော့ စာတွေရေးဖူးပေမယ့် အခုချိန်တော့ အနုအရွတွေ မသိတော့ မရေးတတ်တာတော့အမှန်ပဲ',
      'တစ်ချို့အရာတွေက နှိုင်းယှဉ်လို့မရဘူးထင်ရပေမယ့်  နှိုင်းယှဉ်လို့ရနေပြန်ရော',
      'ဥပမာ ဖတ်ဖူးတဲ့ စာသားတစ်ခုလိုပေါ့',
      '"ယောကျာ်းတစ်ယောက်ကို ပန်းတွေနဲ့တွဲမမြင်ရဘူးလို့ဘယ်သူပြောလဲ?"',
    ],
  },
  {
    id: 'yellow-bloom',
    lines: [
      'ဘေဘီက အရင်က ပန်းတွေကိုမကြိုက်ဘူး',
      '8တန်းနှစ်မှာ အပင်တွေကိုချစ်တတ်လာတယ်',
      'ဘေဘီ့အတွက် စိတ်ငြိမ်ရာက အပင်တွေပဲ',
      'တစ်ဖြည်းဖြည်း ပန်းတွေကိုချစ်လာတယ်',
      'အဝါရောင်တွေကို သဘောကျလာတယ် မြတ်နိုးလာတယ်',
      'အဝါရောင်ဆိုတာ ပျော်ရွှင်မှုတဲ့',
    ],
  },
  {
    id: 'admiration',
    lines: [
      '"ကိုကို့ကို သဘောကျတယ် အထင်ကြီးလေးစားတယ်"',
      '"ကိုကို့ကိုချစ်လာတယ် ဘဝရဲ့တစ်ဆစ်ချိုးအလှည့်အပြောင်းတွေကြားထဲ Manifestation မလုပ်ပါပဲ ရလာတဲ့ ဆုလာဘ်တစ်ခုလိုပဲ',
      'Universeကိုလည်း ကျေးဇူးတင်ရတယ်"',
      '"ဘဝမှာ ကိုကိုရှိလာလို့ပြောင်းလဲလာတဲ့အရာတွေရှိတယ် ကိုကိုက အမေ့အစားရောက်လာတဲ့ ဘေဘီ့ရဲ့ အမေလို အဖေလို အစ်ကိုလို ချစ်သူလို ခင်ပွန်းလို ယုံကြည် အားကိုးရတဲ့သူဖြစ်လာတယ်"',
    ],
  },
  {
    id: 'yellow-tulip-meaning',
    lines: [
      'အပေါ်က စာကိုပြန်ဆက်ရရင် ကိုကိုက အဝါရောင်Tulipတွေနဲ့တူပါတယ် ကိုကို့ကိုမြင်လိုက်တိုင်း နွေးထွေးမှုကိုခံစားရတယ် ပျော်ရွှင်ခြင်းကိုအပိုင်ရသလိုပဲ',
    ],
  },
  {
    id: 'tulip-quote',
    variant: 'callout',
    lines: ['"Yellow Tulip Meaning::Happiness / Cheerfulness / Positivity "'],
  },
  {
    id: 'confession',
    lines: [
      'ဘေဘီဆိုးတာတွေ လွန်ခဲ့တာတွေရှိတယ်',
      'ဘေဘီ့စိတ်ထဲ အရင်ကမဆိုးဖူးသမျှပုံအောဆိုးနေသလိုပဲ Hee"',
      '"သဝန်တိုတာကလည်း ဘေဘီကအတ္တကြီးတယ်ပဲထားပါတော့ ဒါကဝန်ခံတာ ဒါကမှတ်ထားရမယ့်အချက် Notedပါ ကိုကို📍',
      'ဘေဘီက အမေမရှိတည်းက ဆုံးရှုံးရမှာကြောက်တယ် အထူးသဖြင့် ကိုကိုက ဘေဘီ့ဘဝရဲ့ အရေးအကြီးဆုံးလူပဲလေ',
      'ပျောက်သွားမှာ တစ်ခုခုဖြစ်မှာ သူများလုသွားမှာကြောက်တယ် ဘေဘီက ကိုကို့ရဲ့Number One Girlလေး မဖြစ်မှာကြောက်တယ်',
      'ကိုကို့ဦးစားပေးပဲဖြစ်ချင်တယ်"',
      '"ကိုကို့အနားရှိသမျှလူတွေကိုမနာလိုပါဘူး',
      'ဒါက ဘယ်လိုပြောရမလဲ စွဲလမ်းမှုလို့ပြောရင်မရဘူး အဲ့စကားက အရမ်းရိုင်းတယ်',
      'ဘေဘီ့အပိုင်လေးကို  ချစ်လွန်းလို့ ဖြစ်လာရတဲ့ချစ်ခြင်းရဲ့ပြယုဂ်တစ်ခုပါ"',
    ],
  },
  {
    id: 'devotion',
    lines: [
      'ပြောစရာက အများကြီးပဲ ဒါပေမယ့်',
      '"ကိုကို့ကိုချစ်တယ် ဘေဘီက အမြဲတမ်းသစ္စာရှိရှိနဲ့ရှိနေပေးပါမယ်လို့ကတိပေးပါတယ်',
      'မဟုတ်ဘူး ကတိမဟုတ်ဘူး ကိုကို့အပေါ်အမြဲတမ်းသစ္စာရှိပါတယ် ကိုကိုမှားသည်ဖြစ်စေ မှန်သည်ဖြစ်စေ ကိုကို့ဘက်မှာအမြဲရှိနေပေးမယ်',
      'ကိုကို့အရာအားလုံး ဘေဘီ့ဆီပုံအပ်လိုက်"',
      '"ဘေဘီ့ကို အမြဲအလိုလိုက်ပါ ချစ်ပေးပါ',
      'ဘယ်သူ့ထက်မဆိုဦးစားပေးပါ သစ္စာရှိပါ',
      'မုန့်ဝယ်ကျွေးပါ အမြဲသတိရပါ အမြဲချော့ပါ"',
    ],
  },
  {
    id: 'closing',
    variant: 'closing',
    lines: [
      '"ဖတ်ပြီးတဲ့အချိန် ရင်ထဲ ကျန်ခဲ့ရမယ့်အရာက',
      'နွေးထွေးမှုပါ"',
    ],
  },
];
