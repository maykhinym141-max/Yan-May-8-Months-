import React from 'react';
import { TulipEmblem } from './TulipSvg';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-8 border-t border-[#EAB308]/25 bg-[#FFF8D6]/45 px-4 py-10 text-center">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
        <TulipEmblem className="h-7 w-7 opacity-85" />
        <p className="text-sm font-medium tracking-wide text-[#5D4037]">
          Made with 💛 by May for Yan | 29.11.2026
        </p>
      </div>
    </footer>
  );
};
