import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Upload } from 'lucide-react';
import { formatAudioFileName } from '../utils/milestoneLogic';
import { VinylTulipDisc } from './TulipSvg';

export const MusicPlayer: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [songTitle, setSongTitle] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setErrorMessage(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }

    const nextUrl = URL.createObjectURL(file);
    setAudioUrl(nextUrl);
    setSongTitle(formatAudioFileName(file.name));

    requestAnimationFrame(() => {
      const audioEl = audioRef.current;
      if (!audioEl) {
        return;
      }
      audioEl.src = nextUrl;
      audioEl.loop = true;
      audioEl
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    });

    event.target.value = '';
  };

  const togglePlayPause = () => {
    const audioEl = audioRef.current;
    if (!audioEl || !audioUrl) {
      return;
    }

    setErrorMessage(null);
    if (isPlaying) {
      audioEl.pause();
      setIsPlaying(false);
    } else {
      audioEl
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
          setErrorMessage('Tap Play again to start audio');
        });
    }
  };

  const triggerFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <aside
      aria-label="Background music player"
      className="fixed top-4 right-4 z-40 max-w-[calc(100vw-2rem)]"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/mpeg,audio/mp3,audio/wav,audio/x-m4a,audio/mp4,audio/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload background song"
      />
      <audio
        ref={audioRef}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {!songTitle ? (
        <button
          type="button"
          onClick={triggerFilePicker}
          className="group flex items-center gap-2.5 rounded-full border border-[#EAB308]/45 bg-[#FFFDF0]/95 px-4 py-2.5 text-sm font-medium text-[#3E2723] shadow-[0_8px_24px_rgba(62,39,35,0.08)] backdrop-blur-md transition-all duration-200 hover:border-[#EAB308] hover:bg-[#FFF8D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308] cursor-pointer whitespace-nowrap"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F4C430]/30 text-[#8A5A00] transition-transform duration-200 group-hover:scale-105">
            <Music className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>Add Song</span>
        </button>
      ) : (
        <div className="flex items-center gap-2.5 rounded-full border border-[#EAB308]/50 bg-[#FFFDF0]/95 py-1.5 pr-2 pl-2 shadow-[0_10px_28px_rgba(62,39,35,0.1)] backdrop-blur-md">
          <VinylTulipDisc isPlaying={isPlaying} className="h-9 w-9" />

          <div className="min-w-0 max-w-[140px] sm:max-w-[190px] pr-1">
            <p className="truncate text-xs font-semibold text-[#3E2723]" title={songTitle}>
              {songTitle}
            </p>
            <p className="text-[11px] text-[#6D4C41]">
              {errorMessage ?? (isPlaying ? 'Playing softly' : 'Paused')}
            </p>
          </div>

          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4C430] text-[#3E2723] transition-colors duration-200 hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2723] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={triggerFilePicker}
            aria-label="Change song"
            title="Change song"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EAB308]/35 bg-[#FFF8D6] text-[#5D4037] transition-colors duration-200 hover:border-[#EAB308] hover:text-[#3E2723] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308] cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </aside>
  );
};
