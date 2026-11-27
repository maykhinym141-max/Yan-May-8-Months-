import React from 'react';

interface TulipProps {
  className?: string;
  delay?: string;
}

/**
 * Hand-crafted botanical yellow tulip with sage leaves and optional sway animation.
 */
export const YellowTulipIllustration: React.FC<TulipProps> = ({ className = 'w-14 h-28', delay }) => (
  <svg
    viewBox="0 0 80 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`animate-tulip-sway ${className}`}
    style={delay ? { animationDelay: delay } : undefined}
    aria-hidden="true"
  >
    {/* Stem */}
    <path
      d="M40 62 C39 92, 41 120, 40 148"
      stroke="#6B8E23"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Left graceful sage leaf */}
    <path
      d="M40 132 C24 120, 12 96, 16 74 C24 88, 32 106, 40 124 Z"
      fill="#7FA235"
      fillOpacity="0.88"
    />
    <path
      d="M40 132 C28 118, 18 98, 17 78"
      stroke="#55731B"
      strokeWidth="1.1"
      strokeLinecap="round"
      opacity="0.6"
    />
    {/* Right graceful sage leaf */}
    <path
      d="M40 124 C56 112, 68 90, 63 68 C55 82, 48 100, 40 116 Z"
      fill="#6B8E23"
      fillOpacity="0.85"
    />
    {/* Back petal */}
    <path
      d="M40 14 C31 24, 29 44, 40 62 C51 44, 49 24, 40 14 Z"
      fill="#EAB308"
    />
    {/* Left cupped petal */}
    <path
      d="M40 62 C22 58, 17 34, 27 18 C34 25, 39 42, 40 62 Z"
      fill="#F4C430"
    />
    {/* Right cupped petal */}
    <path
      d="M40 62 C58 58, 63 34, 53 18 C46 25, 41 42, 40 62 Z"
      fill="#F7D254"
    />
    {/* Center highlight petal */}
    <path
      d="M40 62 C30 56, 29 34, 40 20 C51 34, 50 56, 40 62 Z"
      fill="#FDE068"
      fillOpacity="0.72"
    />
    <path
      d="M40 24 C37 36, 37 48, 40 59"
      stroke="#D99B06"
      strokeWidth="0.9"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
);

/**
 * Delicate tulip emblem for watermarks, door crest, and section dividers.
 */
export const TulipEmblem: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M32 36 V58" stroke="#6B8E23" strokeWidth="2.4" strokeLinecap="round" />
    <path
      d="M32 52 C22 48, 16 40, 18 32 C24 37, 28 44, 32 50 Z"
      fill="#6B8E23"
      fillOpacity="0.82"
    />
    <path
      d="M32 50 C42 46, 48 38, 46 30 C40 35, 36 42, 32 48 Z"
      fill="#7C9F2D"
      fillOpacity="0.82"
    />
    <path
      d="M32 10 C25 18, 24 29, 32 38 C40 29, 39 18, 32 10 Z"
      fill="#EAB308"
    />
    <path
      d="M32 38 C20 35, 17 20, 24 12 C28 17, 31 27, 32 38 Z"
      fill="#F4C430"
    />
    <path
      d="M32 38 C44 35, 47 20, 40 12 C36 17, 33 27, 32 38 Z"
      fill="#F9D968"
    />
  </svg>
);

/**
 * Spinning vinyl + golden tulip center disc for the aesthetic Music Player.
 */
export const VinylTulipDisc: React.FC<{ isPlaying: boolean; className?: string }> = ({
  isPlaying,
  className = 'w-9 h-9',
}) => (
  <div
    className={`relative shrink-0 rounded-full ${isPlaying ? 'animate-vinyl-spin' : ''} ${className}`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="24" cy="24" r="22" fill="#3E2723" />
      <circle cx="24" cy="24" r="18.5" stroke="#5C4033" strokeWidth="0.9" strokeDasharray="3 2" />
      <circle cx="24" cy="24" r="14.5" stroke="#6D4C41" strokeWidth="0.8" />
      <circle cx="24" cy="24" r="9.5" fill="#F4C430" />
      <path
        d="M24 18.5 C21 20.5, 21 25, 24 27.5 C27 25, 27 20.5, 24 18.5 Z"
        fill="#FFFDF0"
      />
      <circle cx="24" cy="24" r="2.1" fill="#3E2723" />
    </svg>
  </div>
);
