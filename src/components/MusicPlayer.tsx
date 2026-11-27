import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Upload } from 'lucide-react';
import {
  DEFAULT_MEDIA,
  formatAudioFileName,
  isBlobObjectUrl,
} from '../utils/milestoneLogic';
import { VinylTulipDisc } from './TulipSvg';

export const MusicPlayer: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [songTitle, setSongTitle] = useState<string>(DEFAULT_MEDIA.SONG_TITLE);
  const [audioUrl, setAudioUrl] = useState<string>(DEFAULT_MEDIA.SONG_SRC);
  const [isCustomSong, setIsCustomSong] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (isBlobObjectUrl(audioUrl)) {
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
    if (isBlobObjectUrl(audioUrl)) {
      URL.revokeObjectURL(audioUrl);
    }

    const nextUrl = URL.createObjectURL(file);
    setAudioUrl(nextUrl);
    setSongTitle(formatAudioFileName(file.name));
    setIsCustomSong(true);

    requestAnimationFrame(() => {
      const audioEl = audioRef.current;
      if (!audioEl) {
        return;
      }
      audioEl.load();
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

  const handleRestoreDefault = () => {
    setErrorMessage(null);
    if (isBlobObjectUrl(audioUrl)) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(DEFAULT_MEDIA.SONG_SRC);
    setSongTitle(DEFAULT_MEDIA.SONG_TITLE);
    setIsCustomSong(false);
    setIsPlaying(false);

    requestAnimationFrame(() => {
      const audioEl = audioRef.current;
      if (audioEl) {
        audioEl.pause();
        audioEl.load();
      }
    });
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
          setErrorMessage('Tap Play again to start');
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
        src={audioUrl}
        loop
        preload="metadata"
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="flex items-center gap-2.5 rounded-full border border-[#EAB308]/50 bg-[#FFFDF0]/95 py-1.5 pr-2 pl-2 shadow-[0_10px_28px_rgba(62,39,35,0.1)] backdrop-blur-md">
        <VinylTulipDisc isPlaying={isPlaying} className="h-9 w-9" />

        <div className="min-w-0 max-w-[135px] pr-1 sm:max-w-[190px]">
          <p className="truncate text-xs font-semibold text-[#3E2723]" title={songTitle}>
            {songTitle}
          </p>
          <p className="text-[11px] text-[#6D4C41]">
            {errorMessage ?? (isPlaying ? 'Playing softly' : 'Tap play')}
          </p>
        </div>

        <button
          type="button"
          onClick={togglePlayPause}
          aria-label={isPlaying ? `Pause ${songTitle}` : `Play ${songTitle}`}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4C430] text-[#3E2723] transition-colors duration-200 hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2723] cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
          )}
        </button>

        {isCustomSong && (
          <button
            type="button"
            onClick={handleRestoreDefault}
            aria-label="Restore Sunday Morning default song"
            title="Restore Sunday Morning"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EAB308]/35 bg-[#FFF8D6] text-[#5D4037] transition-colors duration-200 hover:border-[#EAB308] hover:text-[#3E2723] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={triggerFilePicker}
          aria-label="Change song"
          title="Upload another song"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EAB308]/35 bg-[#FFF8D6] text-[#5D4037] transition-colors duration-200 hover:border-[#EAB308] hover:text-[#3E2723] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308] cursor-pointer"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
};
