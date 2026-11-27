import React, { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { validateDoorPassword } from '../utils/milestoneLogic';
import { PetalBurst } from './FloatingPetals';
import { TulipEmblem, YellowTulipIllustration } from './TulipSvg';

const TULIP_FIELD_BACKDROP = '/src/assets/images/tulip_field_backdrop_1795789247073.jpg';

interface LockScreenProps {
  onUnlocked: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlocked }) => {
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shakeTick, setShakeTick] = useState(0);
  const [isOpening, setIsOpening] = useState(false);
  const [backdropLoaded, setBackdropLoaded] = useState(true);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isOpening) {
      return;
    }

    if (validateDoorPassword(password)) {
      setErrorMsg(null);
      setIsOpening(true);
      window.setTimeout(() => {
        onUnlocked();
      }, 1350);
    } else {
      setErrorMsg("Try again! Think about Yan's One & Only 🌷");
      setShakeTick((prev) => prev + 1);
    }
  };

  return (
    <section
      aria-label="Opening Lock Screen"
      data-testid="lock-screen"
      className={`relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFDF0] via-[#FFF8D6] to-[#E6E5B2] px-4 py-10 transition-opacity duration-500 ${
        isOpening ? 'opacity-0 delay-[850ms]' : 'opacity-100'
      }`}
    >
      {/* Painterly Yellow Tulip Field Backdrop */}
      {backdropLoaded && (
        <img
          src={TULIP_FIELD_BACKDROP}
          alt="Sunlit meadow of blooming yellow tulips"
          referrerPolicy="no-referrer"
          onError={() => setBackdropLoaded(false)}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ${
            isOpening ? 'scale-105' : 'scale-100'
          }`}
        />
      )}

      {/* Soft sunlit atmospheric veil for legibility and romantic glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFFDF0]/45 via-[#FFF8D6]/20 to-[#3E2723]/30"
        aria-hidden="true"
      />

      {/* Bursting golden glow when doors swing open */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-30 bg-[radial-gradient(circle_at_center,rgba(255,253,240,0.98)_0%,rgba(244,196,48,0.58)_38%,rgba(255,248,214,0)_72%)] transition-all duration-1000 ease-out ${
          isOpening ? 'scale-150 opacity-100' : 'scale-75 opacity-0'
        }`}
      />

      <PetalBurst active={isOpening} />

      {/* Centerpiece: The Charming Yellow Wooden Arch Door */}
      <div
        key={shakeTick}
        className={`relative z-20 flex w-full max-w-[390px] flex-col items-center ${
          shakeTick > 0 && !isOpening ? 'animate-door-shake' : ''
        }`}
      >
        {/* Archway Frame around the Yellow Wooden Door */}
        <div className="relative w-full rounded-t-[195px] rounded-b-2xl border-[6px] border-[#8D6E48] bg-[#FFF8D6] p-2.5 shadow-[0_28px_60px_rgba(62,39,35,0.28)]">
          {/* Botanical Arch Accent */}
          <div className="pointer-events-none absolute -top-6 left-1/2 z-30 flex -translate-x-1/2 items-center justify-center rounded-full border border-[#EAB308]/60 bg-[#FFFDF0] p-2 shadow-sm">
            <TulipEmblem className="h-8 w-8" />
          </div>

          {/* 3D Perspective Doorway Interior */}
          <div
            className="relative h-[475px] w-full overflow-hidden rounded-t-[184px] rounded-b-xl bg-[radial-gradient(circle_at_center,#FFFDF0_0%,#FDE68A_55%,#F4C430_100%)] sm:h-[505px]"
            style={{ perspective: '1300px' }}
          >
            {/* Warm golden sanctuary revealed behind the opening door */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <TulipEmblem className="mb-3 h-14 w-14 opacity-90" />
              <p className="font-display text-3xl font-semibold tracking-wide text-[#3E2723]">
                Welcome Home
              </p>
              <p className="mt-1 text-sm text-[#6D4C41]">Yan &amp; May · 29.11.2026</p>
            </div>

            {/* Double Yellow Wooden Doors */}
            <div className="absolute inset-0 grid grid-cols-2" style={{ transformStyle: 'preserve-3d' }}>
              {/* Left Wooden Door Leaf */}
              <div
                style={{
                  transformOrigin: 'left center',
                  backfaceVisibility: 'hidden',
                  transform: isOpening ? 'rotateY(-110deg)' : 'rotateY(0deg)',
                }}
                className="yellow-door-wood relative h-full w-full border-r border-[#B8860B]/60 shadow-[inset_4px_0_12px_rgba(255,253,240,0.45)] transition-transform duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {/* Raised wood molding panels */}
                <div className="absolute top-20 right-3 left-5 h-32 rounded-tl-[80px] rounded-tr-md rounded-b-md border-2 border-[#C79312]/55 bg-[#F7CF4C]/35 shadow-inner" />
                <div className="absolute right-3 bottom-7 left-5 h-36 rounded-md border-2 border-[#C79312]/55 bg-[#EBB822]/35 shadow-inner" />
                {/* Brass Door Handle Left */}
                <div className="absolute top-[54%] right-2.5 h-8 w-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#9A6B12] via-[#5C3D08] to-[#9A6B12] shadow-sm" />
              </div>

              {/* Right Wooden Door Leaf */}
              <div
                style={{
                  transformOrigin: 'right center',
                  backfaceVisibility: 'hidden',
                  transform: isOpening ? 'rotateY(110deg)' : 'rotateY(0deg)',
                }}
                className="yellow-door-wood relative h-full w-full border-l border-[#FFFDF0]/45 shadow-[inset_-4px_0_12px_rgba(120,74,12,0.16)] transition-transform duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {/* Raised wood molding panels */}
                <div className="absolute top-20 right-5 left-3 h-32 rounded-tl-md rounded-tr-[80px] rounded-b-md border-2 border-[#C79312]/55 bg-[#F7CF4C]/35 shadow-inner" />
                <div className="absolute right-5 bottom-7 left-3 h-36 rounded-md border-2 border-[#C79312]/55 bg-[#EBB822]/35 shadow-inner" />
                {/* Brass Door Handle Right */}
                <div className="absolute top-[54%] left-2.5 h-8 w-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#9A6B12] via-[#5C3D08] to-[#9A6B12] shadow-sm" />
              </div>
            </div>

            {/* Password Input Plaque Mounted Over the Closed Door */}
            <div
              className={`relative z-20 flex h-full w-full flex-col items-center justify-center px-5 pt-10 pb-6 transition-all duration-300 ${
                isOpening ? 'pointer-events-none translate-y-3 scale-90 opacity-0' : 'translate-y-0 scale-100 opacity-100'
              }`}
            >
              <div className="w-full rounded-2xl border border-[#EAB308]/55 bg-[#FFFDF0]/96 p-6 shadow-[0_14px_34px_rgba(62,39,35,0.18)] backdrop-blur-sm">
                <div className="mb-4 text-center">
                  <p className="text-xs font-medium tracking-[0.22em] text-[#55731B]">
                    29.11.2026
                  </p>
                  <h1 className="font-display mt-1 text-3xl font-semibold text-[#3E2723]">
                    Yan &amp; May
                  </h1>
                  <p className="mt-1 text-xs text-[#6D4C41]">
                    Unlock the yellow garden door
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                  <div>
                    <label
                      htmlFor="door-password"
                      className="mb-1.5 block text-xs font-semibold text-[#3E2723]"
                    >
                      Secret Word
                    </label>
                    <div className="relative">
                      <KeyRound
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A1780A]"
                        aria-hidden="true"
                      />
                      <input
                        id="door-password"
                        name="password"
                        type="text"
                        autoComplete="off"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errorMsg) {
                            setErrorMsg(null);
                          }
                        }}
                        placeholder="Enter password..."
                        aria-describedby="password-hint password-error"
                        className="w-full rounded-xl border border-[#EAB308]/50 bg-[#FFF8D6]/65 py-2.5 pr-3.5 pl-10 text-sm text-[#3E2723] placeholder:text-[#8D6E63] transition-colors focus:border-[#C5930B] focus:bg-[#FFFDF0] focus:outline-none focus:ring-2 focus:ring-[#F4C430]/50"
                      />
                    </div>
                    <p
                      id="password-hint"
                      className="mt-2 text-center text-xs font-medium text-[#5D4037]"
                    >
                      Hint: Yan&apos;s One &amp; Only
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      id="password-error"
                      role="alert"
                      className="rounded-xl border border-[#D97706]/35 bg-[#FEF3C7] px-3 py-2 text-center text-xs font-medium text-[#78350F]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isOpening}
                    className="w-full rounded-xl bg-[#3E2723] px-4 py-2.5 text-sm font-semibold text-[#FFFDF0] shadow-sm transition-all duration-200 hover:bg-[#52352F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2723] disabled:opacity-60 cursor-pointer"
                  >
                    Open Door
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gentle swaying foreground yellow tulips bordering the meadow floor */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 flex items-end justify-between px-2 sm:px-10"
        aria-hidden="true"
      >
        <div className="flex items-end -space-x-4">
          <YellowTulipIllustration className="h-32 w-16 sm:h-40 sm:w-20" delay="0s" />
          <YellowTulipIllustration className="h-24 w-12 sm:h-32 sm:w-16" delay="-1.6s" />
          <YellowTulipIllustration className="hidden h-28 w-14 md:block" delay="-3.1s" />
        </div>
        <div className="flex items-end -space-x-4">
          <YellowTulipIllustration className="hidden h-28 w-14 md:block" delay="-2.3s" />
          <YellowTulipIllustration className="h-24 w-12 sm:h-32 sm:w-16" delay="-0.9s" />
          <YellowTulipIllustration className="h-32 w-16 sm:h-40 sm:w-20" delay="-2.8s" />
        </div>
      </div>
    </section>
  );
};
