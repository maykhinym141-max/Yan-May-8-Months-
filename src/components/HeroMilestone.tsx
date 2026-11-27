import React, { useEffect, useRef, useState } from 'react';
import { Camera, RotateCcw } from 'lucide-react';
import { DEFAULT_MEDIA, loadCouplePhoto, saveCouplePhoto } from '../utils/milestoneLogic';
import { TulipEmblem, YellowTulipIllustration } from './TulipSvg';

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file'));
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) {
        reject(new Error('Empty image data'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        } catch {
          resolve(rawDataUrl);
        }
      };
      img.onerror = () => resolve(rawDataUrl);
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export const HeroMilestone: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(() => {
    if (typeof window === 'undefined') {
      return null;
    }
    return loadCouplePhoto(window.localStorage);
  });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [customPhotoUrl]);

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      setStatusMessage('Please select an image file (JPG, PNG, or WebP).');
      event.target.value = '';
      return;
    }

    try {
      const compressed = await compressImageFile(file);
      const saved = saveCouplePhoto(window.localStorage, compressed);
      setCustomPhotoUrl(compressed);
      setStatusMessage(
        saved
          ? 'Custom couple photo saved to this browser.'
          : 'Photo displayed (storage limit reached, may not persist after reload).',
      );
    } catch {
      setStatusMessage('Could not load that image. Please try another photo.');
    }

    event.target.value = '';
  };

  const handleResetPhoto = () => {
    saveCouplePhoto(window.localStorage, null);
    setCustomPhotoUrl(null);
    setStatusMessage('Restored default Yan & May photo.');
  };

  const displayedSrc = customPhotoUrl ?? DEFAULT_MEDIA.COUPLE_PHOTO_SRC;

  return (
    <section
      id="milestone-hero"
      aria-labelledby="milestone-heading"
      className="relative overflow-hidden px-4 pt-20 pb-14 sm:px-8 sm:pt-20 sm:pb-20"
    >
      {/* Soft warm buttercream sunlit halo behind the centerpiece */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,248,214,0.95)_0%,rgba(244,196,48,0.14)_45%,rgba(255,253,240,0)_74%)]"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Arch-Shaped Couple Photo Frame sized for 4:3 Couple Artwork with Swaying Side Tulips */}
        <div className="animate-fade-up relative flex w-full items-end justify-center">
          {/* Left botanical tulip accent (desktop & tablet) */}
          <div className="pointer-events-none mr-5 hidden pb-4 md:block" aria-hidden="true">
            <YellowTulipIllustration className="h-32 w-16 opacity-90" delay="-0.6s" />
          </div>

          {/* Gallery Arch Polaroid Frame */}
          <div className="relative w-full max-w-[440px] rounded-t-[135px] rounded-b-2xl border border-[#EAB308]/45 bg-[#FFFDF8] p-3.5 pb-5 shadow-[0_20px_50px_rgba(62,39,35,0.09)] sm:max-w-[470px] sm:rounded-t-[160px] sm:p-4 sm:pb-6">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="sr-only"
              aria-label="Upload couple photo"
            />

            {/* Arch Aperture (4:3 keeps both Yan & May clearly framed) */}
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-t-[122px] rounded-b-xl bg-[#FFF8D6] sm:rounded-t-[146px]">
              {!imageFailed ? (
                <img
                  src={displayedSrc}
                  alt="Yan and May smiling together over morning tea on a sunlit balcony"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF0] to-[#FFF8D6] px-6 text-center">
                  <TulipEmblem className="mb-3 h-14 w-14" />
                  <p className="font-display text-xl text-[#3E2723]">Yan &amp; May</p>
                  <p className="mt-1 text-xs text-[#6D4C41]">Add your favorite photo together</p>
                </div>
              )}

              {/* Subtle bottom gradient scrim only on hover/focus or bottom edge */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#3E2723]/45 via-[#3E2723]/10 to-transparent"
                aria-hidden="true"
              />

              {/* Clean Upload / Change Couple Photo Overlay Controls */}
              <div className="absolute right-3 bottom-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 rounded-full border border-[#FFFDF0]/75 bg-[#FFFDF0]/92 px-3.5 py-1.5 text-xs font-semibold text-[#3E2723] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#FFF8D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4C430] cursor-pointer whitespace-nowrap"
                >
                  <Camera className="h-3.5 w-3.5 text-[#A1780A]" aria-hidden="true" />
                  <span>{customPhotoUrl ? 'Change Photo' : 'Upload Photo'}</span>
                </button>

                {customPhotoUrl && (
                  <button
                    type="button"
                    onClick={handleResetPhoto}
                    aria-label="Restore default couple photo"
                    title="Restore default couple photo"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFFDF0]/70 bg-[#3E2723]/80 text-[#FFFDF0] backdrop-blur-sm transition-colors duration-200 hover:bg-[#3E2723] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4C430] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Polaroid / Keepsake Mat Signature Strip */}
            <div className="mt-3.5 flex items-center justify-center gap-2 text-xs tracking-[0.18em] text-[#6D4C41]">
              <span>8 MONTHS</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#55731B]">YELLOW TULIPS</span>
            </div>
          </div>

          {/* Right botanical tulip accent (desktop & tablet) */}
          <div className="pointer-events-none ml-5 hidden pb-4 md:block" aria-hidden="true">
            <YellowTulipIllustration className="h-32 w-16 -scale-x-100 opacity-90" delay="-2.1s" />
          </div>
        </div>

        {statusMessage && (
          <p role="status" className="mt-3 text-xs font-medium text-[#55731B]">
            {statusMessage}
          </p>
        )}

        {/* Milestone Date, Couple Names & Headline */}
        <div
          className="animate-fade-up mt-9 space-y-2.5"
          style={{ animationDelay: '100ms' }}
        >
          <p className="text-sm font-semibold tracking-[0.28em] text-[#55731B] sm:text-base">
            29.11.2026
          </p>
          <h1
            id="milestone-heading"
            className="font-display text-5xl font-semibold tracking-tight text-[#3E2723] text-balance sm:text-6xl"
          >
            Yan &amp; May
          </h1>
          <p className="font-display text-2xl font-medium italic text-[#6D4C41] sm:text-3xl">
            Happy 8 - Months Milestone 🌷💛
          </p>
        </div>

        {/* Botanical Divider Leading Into the Love Letter */}
        <div
          className="mt-10 flex w-full max-w-xs items-center justify-center gap-4"
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#EAB308]/55" />
          <TulipEmblem className="h-7 w-7 opacity-85" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#EAB308]/55" />
        </div>
      </div>
    </section>
  );
};
