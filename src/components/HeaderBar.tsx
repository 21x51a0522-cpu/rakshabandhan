import React from 'react';
import { Sparkles, Crown } from 'lucide-react';
import { GlowingDiya } from './RakhiDecorations';

interface HeaderBarProps {
  sisterName: string;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ sisterName }) => {
  return (
    <header className="relative z-20 w-full px-4 py-3 sm:px-6 flex items-center justify-between border-b border-amber-500/20 bg-[#160416]/70 backdrop-blur-md">
      {/* Brand / Emblem */}
      <div className="flex items-center gap-2.5">
        <GlowingDiya className="w-6 h-6 hidden sm:inline-flex" />
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <Crown className="w-4 h-4 text-amber-400" />
            <span className="text-base sm:text-lg font-black font-royal gold-gradient-text tracking-wider">
              VINAY
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-semibold border border-rose-500/30">
              Rakhi Special
            </span>
          </div>
          <span className="text-[11px] text-pink-200/80 font-medium">
            From Vinay 👦 • For {sisterName || "Sister"} 💝
          </span>
        </div>
      </div>

      {/* Decorative Badge */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-amber-400 px-3.5 py-1.5 rounded-full bg-amber-950/50 border border-amber-500/30 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
          <span className="font-bold tracking-wider text-[11px]">VINAY'S EDITION</span>
        </div>
      </div>
    </header>
  );
};
