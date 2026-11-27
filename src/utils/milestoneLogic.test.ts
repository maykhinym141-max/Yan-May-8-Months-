import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addYanNote,
  createYanNote,
  DEFAULT_MEDIA,
  deleteYanNote,
  formatAudioFileName,
  formatNotesForExport,
  isBlobObjectUrl,
  loadCouplePhoto,
  loadYanNotes,
  LOVE_LETTER_SECTIONS,
  saveCouplePhoto,
  saveYanNotes,
  shouldAutoStartFromSearch,
  type StorageLike,
  validateDoorPassword,
} from './milestoneLogic';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

test('validateDoorPassword accepts Babe, Baby, May case-insensitively with trimming', () => {
  assert.equal(validateDoorPassword('Babe'), true);
  assert.equal(validateDoorPassword('  babe  '), true);
  assert.equal(validateDoorPassword('BABY'), true);
  assert.equal(validateDoorPassword(' May '), true);
  assert.equal(validateDoorPassword('mAy'), true);
});

test('validateDoorPassword rejects invalid or empty passwords', () => {
  assert.equal(validateDoorPassword(''), false);
  assert.equal(validateDoorPassword('   '), false);
  assert.equal(validateDoorPassword('Yan'), false);
  assert.equal(validateDoorPassword('Babes'), false);
  assert.equal(validateDoorPassword('Tulip'), false);
});

test('shouldAutoStartFromSearch detects ?autostart=1 accurately', () => {
  assert.equal(shouldAutoStartFromSearch('?autostart=1'), true);
  assert.equal(shouldAutoStartFromSearch('?foo=bar&autostart=1'), true);
  assert.equal(shouldAutoStartFromSearch('?autostart=0'), false);
  assert.equal(shouldAutoStartFromSearch(''), false);
});

test('createYanNote and addYanNote support unlimited length and reject whitespace-only input', () => {
  assert.equal(createYanNote('   \n\t  '), null);

  const longMessage = 'ချစ်တယ် ဘေဘီ 💛 '.repeat(500);
  const fixedDate = new Date('2026-11-29T10:30:00.000Z');
  const first = addYanNote([], longMessage, fixedDate);
  assert.ok(first.added);
  assert.equal(first.notes.length, 1);
  assert.equal(first.added.content.length, longMessage.trimEnd().length);
  assert.equal(first.added.createdAt, '2026-11-29T10:30:00.000Z');

  const second = addYanNote(first.notes, 'Second memory', new Date('2026-11-29T11:00:00.000Z'));
  assert.equal(second.notes.length, 2);
  assert.equal(second.notes[0].content, 'Second memory');
});

test('deleteYanNote removes the targeted note by id', () => {
  const { notes } = addYanNote([], 'First note', new Date('2026-11-29T10:00:00.000Z'));
  const { notes: updated } = addYanNote(notes, 'Second note', new Date('2026-11-29T10:05:00.000Z'));
  const remaining = deleteYanNote(updated, updated[0].id);
  assert.equal(remaining.length, 1);
  assert.equal(remaining[0].content, 'First note');
});

test('notes and couple photo persist cleanly through StorageLike', () => {
  const storage = createMemoryStorage();
  const { notes } = addYanNote([], 'Saved forever 🌷', new Date('2026-11-29T12:00:00.000Z'));
  assert.equal(saveYanNotes(storage, notes), true);
  const loaded = loadYanNotes(storage);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].content, 'Saved forever 🌷');

  const dataUrl = 'data:image/jpeg;base64,/9j/4AAQSkZJRg==';
  assert.equal(saveCouplePhoto(storage, dataUrl), true);
  assert.equal(loadCouplePhoto(storage), dataUrl);
  assert.equal(saveCouplePhoto(storage, null), true);
  assert.equal(loadCouplePhoto(storage), null);
});

test('formatAudioFileName strips audio extensions cleanly', () => {
  assert.equal(formatAudioFileName('Yellow - Coldplay.mp3'), 'Yellow - Coldplay');
  assert.equal(formatAudioFileName('Our_Song.M4A'), 'Our_Song');
  assert.equal(formatAudioFileName('   '), 'Our Song');
});

test('formatNotesForExport produces readable keepsake export', () => {
  const { notes } = addYanNote([], 'Happy 8 months May!', new Date('2026-11-29T08:00:00.000Z'));
  const exported = formatNotesForExport(notes);
  assert.match(exported, /For Yan's Words/);
  assert.match(exported, /Happy 8 months May!/);
});

test('love letter preserves key Burmese lines and emojis', () => {
  const fullText = LOVE_LETTER_SECTIONS.flatMap((s) => s.lines).join('\n');
  assert.ok(fullText.includes('အဟမ်းးး'));
  assert.ok(fullText.includes('(သတိ - စာကျော်မဖတ်ရ  စာရှည်ပါမည်)'));
  assert.ok(fullText.includes('"Yellow Tulip Meaning::Happiness / Cheerfulness / Positivity "'));
  assert.ok(fullText.includes('Notedပါ ကိုကို📍'));
  assert.ok(fullText.includes('နွေးထွေးမှုပါ"'));
});

test('DEFAULT_MEDIA points to built-in couple photo and Sunday Morning audio', () => {
  assert.equal(DEFAULT_MEDIA.COUPLE_PHOTO_SRC, '/assets/aistudio/IMG_20261127_212939_031_7409135d.jpg');
  assert.equal(DEFAULT_MEDIA.SONG_TITLE, 'Sunday Morning');
  assert.equal(DEFAULT_MEDIA.SONG_SRC, '/assets/aistudio/Sunday_Morning_bb0a1c23.mp3');
  assert.equal(isBlobObjectUrl(DEFAULT_MEDIA.SONG_SRC), false);
  assert.equal(isBlobObjectUrl('blob:http://localhost:3000/123'), true);
});
