import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Trash2 } from 'lucide-react';
import {
  addYanNote,
  deleteYanNote,
  formatNotesForExport,
  formatNoteTimestamp,
  loadYanNotes,
  saveYanNotes,
  type YanNote,
} from '../utils/milestoneLogic';
import { TulipEmblem } from './TulipSvg';

export const YanReplyBox: React.FC = () => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [draft, setDraft] = useState('');
  const [notes, setNotes] = useState<YanNote[]>(() => {
    if (typeof window === 'undefined') {
      return [];
    }
    return loadYanNotes(window.localStorage);
  });
  const [feedback, setFeedback] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Auto-expand textarea height smoothly as Yan writes unlimited text
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) {
      return;
    }
    el.style.height = 'auto';
    el.style.height = `${Math.max(150, el.scrollHeight)}px`;
  }, [draft]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = addYanNote(notes, draft);
    if (!result.added) {
      setValidationError('Please write a message for May before saving 🌷');
      return;
    }

    setValidationError(null);
    setNotes(result.notes);
    const persisted = saveYanNotes(window.localStorage, result.notes);
    setDraft('');
    setFeedback(
      persisted
        ? 'Your words are saved below forever 💛'
        : 'Saved for this session (browser storage is full).',
    );
  };

  const handleDelete = (id: string) => {
    const next = deleteYanNote(notes, id);
    setNotes(next);
    saveYanNotes(window.localStorage, next);
    setFeedback(null);
  };

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Fallback copy for restricted iframe contexts
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        setCopiedId(id);
        window.setTimeout(() => {
          setCopiedId((current) => (current === id ? null : current));
        }, 2000);
      } finally {
        document.body.removeChild(temp);
      }
    }
  };

  const handleExportTxt = () => {
    const exportContent = formatNotesForExport(notes);
    const blob = new Blob([exportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Yan-Words-For-May-29-11-2026.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const charCount = draft.length;

  return (
    <section
      id="yan-reply"
      aria-labelledby="yan-reply-heading"
      className="relative px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="animate-fade-up mx-auto max-w-3xl">
        {/* Section Heading */}
        <div className="mb-8 text-center">
          <div className="mb-3 flex justify-center" aria-hidden="true">
            <TulipEmblem className="h-9 w-9" />
          </div>
          <h2
            id="yan-reply-heading"
            className="font-display text-3xl font-semibold text-[#3E2723] sm:text-4xl"
          >
            For Yan&apos;s Words 💛
          </h2>
          <p className="font-burmese mt-2.5 text-sm text-[#5D4037] sm:text-base">
            ကိုကို ပြောချင်တာလေးတွေ ရေးခဲ့လို့ရတယ်နော် (စာလုံးရေ အကန့်အသတ်မရှိ)
          </p>
        </div>

        {/* Cozy Composer Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#EAB308]/45 bg-[#FFF8D6]/65 p-5 shadow-[0_16px_42px_rgba(62,39,35,0.06)] sm:p-8"
        >
          <label htmlFor="yan-note-textarea" className="sr-only">
            Write a reply for May (unlimited length)
          </label>
          <textarea
            ref={textareaRef}
            id="yan-note-textarea"
            name="yanNote"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (validationError) {
                setValidationError(null);
              }
              if (feedback) {
                setFeedback(null);
              }
            }}
            placeholder="Write anything in your heart for May... (English or Burmese, as long as you wish)"
            rows={5}
            className="font-burmese w-full resize-none overflow-hidden rounded-2xl border border-[#EAB308]/45 bg-[#FFFDF8] px-5 py-4 text-[16px] text-[#3E2723] placeholder:text-[#8D6E63] transition-colors focus:border-[#C5930B] focus:outline-none focus:ring-2 focus:ring-[#F4C430]/45"
          />

          {validationError && (
            <p role="alert" className="mt-2.5 text-xs font-medium text-[#92400E]">
              {validationError}
            </p>
          )}

          {feedback && (
            <p role="status" className="mt-2.5 text-xs font-medium text-[#4F6B18]">
              {feedback}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#6D4C41] tabular-nums">
              {charCount.toLocaleString()} {charCount === 1 ? 'character' : 'characters'} · Unlimited
            </p>

            <button
              type="submit"
              className="rounded-xl bg-[#F4C430] px-6 py-2.5 text-sm font-semibold text-[#3E2723] shadow-sm transition-all duration-200 hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2723] cursor-pointer whitespace-nowrap"
            >
              Save Note 🌷
            </button>
          </div>
        </form>

        {/* Saved Memory Cards */}
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAB308]/25 pb-3">
            <h3 className="font-display text-2xl font-semibold text-[#3E2723]">
              Saved Keepsake Notes{' '}
              <span className="font-sans text-sm font-normal text-[#6D4C41] tabular-nums">
                ({notes.length})
              </span>
            </h3>

            {notes.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyText(formatNotesForExport(notes), 'all')}
                  className="flex items-center gap-1.5 rounded-lg border border-[#EAB308]/45 bg-[#FFFDF0] px-3 py-1.5 text-xs font-medium text-[#3E2723] transition-colors hover:bg-[#FFF8D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308] cursor-pointer whitespace-nowrap"
                >
                  {copiedId === 'all' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#55731B]" aria-hidden="true" />
                      <span>Copied All</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8A5A00]" aria-hidden="true" />
                      <span>Copy All</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleExportTxt}
                  className="flex items-center gap-1.5 rounded-lg border border-[#EAB308]/45 bg-[#FFFDF0] px-3 py-1.5 text-xs font-medium text-[#3E2723] transition-colors hover:bg-[#FFF8D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308] cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-[#8A5A00]" aria-hidden="true" />
                  <span>Export .txt</span>
                </button>
              </div>
            )}
          </div>

          {notes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#EAB308]/45 bg-[#FFFDF5] px-6 py-10 text-center">
              <p className="text-sm text-[#6D4C41]">
                No notes saved yet. When Ko Ko writes a note above, it will appear right here as a
                keepsake card.
              </p>
            </div>
          ) : (
            <ul className="space-y-4" data-testid="saved-notes-list">
              {notes.map((note) => {
                const timestamp = formatNoteTimestamp(note.createdAt);
                const isCopied = copiedId === note.id;
                return (
                  <li
                    key={note.id}
                    className="rounded-2xl border-2 border-[#F4C430]/65 bg-[#FFFDF6] p-5 shadow-[0_8px_24px_rgba(62,39,35,0.04)] sm:p-6"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#EAB308]/20 pb-2.5">
                      <time
                        dateTime={note.createdAt}
                        className="text-xs font-medium text-[#55731B] tabular-nums"
                      >
                        {timestamp}
                      </time>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => copyText(note.content, note.id)}
                          aria-label={`Copy note from ${timestamp}`}
                          className="flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-[#5D4037] transition-colors hover:bg-[#FFF8D6] hover:text-[#3E2723] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308] cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#55731B]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(note.id)}
                          aria-label={`Delete note from ${timestamp}`}
                          className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#8D6E63] transition-colors hover:bg-[#FEF3C7] hover:text-[#78350F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="sr-only">Delete</span>
                        </button>
                      </div>
                    </div>

                    <p className="font-burmese whitespace-pre-wrap break-words text-[15.5px] text-[#3E2723]">
                      {note.content}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
