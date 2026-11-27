import { useState } from 'react';
import { FloatingPetals } from './components/FloatingPetals';
import { Footer } from './components/Footer';
import { HeroMilestone } from './components/HeroMilestone';
import { LockScreen } from './components/LockScreen';
import { LoveLetter } from './components/LoveLetter';
import { MusicPlayer } from './components/MusicPlayer';
import { YanReplyBox } from './components/YanReplyBox';
import { shouldAutoStartFromSearch } from './utils/milestoneLogic';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    return shouldAutoStartFromSearch(window.location.search);
  });

  return (
    <div
      className="relative min-h-screen bg-[#FFFDF0] text-[#3E2723]"
      data-state={isUnlocked ? 'unlocked' : 'locked'}
    >
      {/* Subtle floating yellow tulip petals across the experience */}
      <FloatingPetals />

      {/* Persistent aesthetic floating Music Player (works seamlessly across lock screen & main page) */}
      <MusicPlayer />

      {!isUnlocked ? (
        <LockScreen onUnlocked={() => setIsUnlocked(true)} />
      ) : (
        <div className="animate-fade-up relative z-10">
          <main>
            <HeroMilestone />
            <LoveLetter />
            <YanReplyBox />
          </main>
          <Footer />
        </div>
      )}
    </div>
  );
}
