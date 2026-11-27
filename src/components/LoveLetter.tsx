import React, { useState } from 'react';
import { LOVE_LETTER_SECTIONS } from '../utils/milestoneLogic';
import { TulipEmblem } from './TulipSvg';

const CORNER_TULIP_ART = '/src/assets/images/tulip_botanical_corner_1795789246972.jpg';

export const LoveLetter: React.FC = () => {
  const [cornerArtLoaded, setCornerArtLoaded] = useState(true);

  return (
    <section
      id="love-letter"
      aria-labelledby="letter-heading"
      className="relative px-4 py-8 sm:px-6 sm:py-12"
    >
      <article className="stationery-paper animate-fade-up relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#EAB308]/40 px-6 pt-16 pb-12 shadow-[0_22px_60px_rgba(62,39,35,0.07)] sm:px-14 sm:py-16">
        {/* Inner Archival Stationery Double-Hairline Border */}
        <div
          className="pointer-events-none absolute inset-3 rounded-2xl border border-[#EAB308]/25 sm:inset-5"
          aria-hidden="true"
        />

        {/* Top-Right Watercolor Yellow Tulip Corner Decoration */}
        {cornerArtLoaded && (
          <img
            src={CORNER_TULIP_ART}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setCornerArtLoaded(false)}
            className="corner-botanical-mask pointer-events-none absolute top-1 right-1 h-28 w-28 object-contain opacity-65 mix-blend-multiply select-none sm:top-2 sm:right-2 sm:h-48 sm:w-48 sm:opacity-85"
          />
        )}

        {/* Bottom-Left Mirrored Watercolor Yellow Tulip Corner Decoration */}
        {cornerArtLoaded && (
          <img
            src={CORNER_TULIP_ART}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="corner-botanical-mask pointer-events-none absolute bottom-1 left-1 h-28 w-28 -scale-x-100 -scale-y-100 object-contain opacity-60 mix-blend-multiply select-none sm:bottom-2 sm:left-2 sm:h-48 sm:w-48 sm:opacity-80"
          />
        )}

        {/* Subtle Botanical Yellow Tulip Emblem Watermark Centered Behind Stationery */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <TulipEmblem className="h-72 w-72 opacity-[0.06] sm:h-96 sm:w-96" />
        </div>

        {/* Stationery Header */}
        <header className="relative z-10 mb-10 pt-2 text-center sm:pt-0">
          <p className="text-xs font-medium tracking-[0.22em] text-[#55731B]">
            A Letter for Ko Ko
          </p>
          <h2
            id="letter-heading"
            className="font-display mt-2 text-3xl font-semibold text-[#3E2723] sm:text-4xl"
          >
            From May, With Warmth
          </h2>
          <div className="mx-auto mt-4 h-px w-20 bg-[#EAB308]/55" aria-hidden="true" />
        </header>

        {/* Exact Burmese Letter Body with Airy Generous Leading */}
        <div className="font-burmese relative z-10 mx-auto max-w-[64ch] space-y-6 text-[16px] text-[#3E2723] sm:text-[17px]">
          {LOVE_LETTER_SECTIONS.map((section) => {
            if (section.variant === 'warning') {
              return (
                <p
                  key={section.id}
                  className="py-1 text-center text-[15px] font-medium text-[#6D4C41] italic"
                >
                  {section.lines[0]}
                </p>
              );
            }

            if (section.variant === 'callout') {
              return (
                <blockquote
                  key={section.id}
                  className="my-8 border-y border-[#EAB308]/40 bg-[#FFF8D6]/55 px-5 py-5 text-center font-display text-xl font-semibold italic text-[#3E2723] sm:text-2xl"
                >
                  {section.lines[0]}
                </blockquote>
              );
            }

            if (section.variant === 'closing') {
              return (
                <div
                  key={section.id}
                  className="mt-8 border-t border-[#EAB308]/35 pt-8 text-center"
                >
                  <p className="text-[17px] font-semibold text-[#3E2723] sm:text-[18px]">
                    {section.lines.map((line, idx) => (
                      <React.Fragment key={idx}>
                        {line}
                        {idx < section.lines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                  <p className="mt-4 pr-2 text-right text-2xl sm:pr-6" aria-label="Yellow tulip and yellow heart">
                    🌷💛
                  </p>
                </div>
              );
            }

            return (
              <div key={section.id} className="space-y-3">
                {section.lines.map((line, idx) => (
                  <p key={idx} className="leading-[2.05]">
                    {line}
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </article>
    </section>
  );
};
