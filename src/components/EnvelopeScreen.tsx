import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, MailOpen } from 'lucide-react';
import { sounds } from '../utils/audio';
import { TraditionalRakhi, GlowingDiya } from './RakhiDecorations';

interface EnvelopeScreenProps {
  onOpenComplete: () => void;
  sisterName: string;
}

export const EnvelopeScreen: React.FC<EnvelopeScreenProps> = ({ onOpenComplete, sisterName }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [sealBroken, setSealBroken] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpening) return;
    setIsOpening(true);
    sounds.playEnvelopeOpen();

    // Trigger soft celebratory confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#fbbf24', '#f43f5e', '#ec4899', '#fde047', '#a855f7'],
        disableForReducedMotion: true,
      });
    } catch {
      // Fallback safe
    }

    setTimeout(() => {
      setSealBroken(true);
    }, 400);

    // Transition smoothly to invitation screen after animation completes
    setTimeout(() => {
      onOpenComplete();
    }, 1800);
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-65px)] px-4 py-8 max-w-4xl mx-auto text-center">
      {/* Festive Intro Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-200 text-xs sm:text-sm font-semibold mb-6 shadow-inner"
      >
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin-slow" />
        <span>Festive Raksha Bandhan Surprise Edition</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin-slow" />
      </motion.div>

      {/* Main Decorative Envelope Container */}
      <div className="relative w-full max-w-lg aspect-[1.35/1] sm:aspect-[1.5/1] my-4 flex items-center justify-center">
        {/* Ambient Glow behind envelope */}
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -inset-4 bg-gradient-to-r from-amber-500/25 via-rose-600/30 to-purple-600/25 rounded-3xl blur-xl pointer-events-none"
        />

        {/* The Envelope Body */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative w-full h-full rounded-2xl bg-gradient-to-b from-[#4a0e2e] via-[#380922] to-[#250416] p-4 sm:p-6 shadow-2xl border-2 border-amber-400/40 flex flex-col justify-between overflow-hidden"
          style={{
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 0 25px rgba(251, 191, 36, 0.2)',
          }}
        >
          {/* Ornate Golden Indian Border Corner Motifs */}
          <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-amber-400/60 rounded-tl-lg" />
          <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-amber-400/60 rounded-tr-lg" />
          <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-amber-400/60 rounded-bl-lg" />
          <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-amber-400/60 rounded-br-lg" />

          {/* Diagonal Envelope Flap Creases */}
          <div className="absolute inset-0 pointer-events-none opacity-25">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M 0 0 L 50 50 L 100 0" fill="none" stroke="#fbbf24" strokeWidth="0.75" />
              <path d="M 0 100 L 50 50 L 100 100" fill="none" stroke="#fbbf24" strokeWidth="0.75" />
            </svg>
          </div>

          {/* Letter Peeking out during Opening Animation */}
          <AnimatePresence>
            {isOpening && (
              <motion.div
                initial={{ y: 80, opacity: 0, scale: 0.9 }}
                animate={{ y: -60, opacity: 1, scale: 1.05 }}
                transition={{ duration: 1.1, ease: 'easeOut', delay: 0.3 }}
                className="absolute inset-x-6 top-8 h-48 bg-gradient-to-b from-amber-50 to-amber-100 text-rose-950 rounded-xl p-4 shadow-2xl border border-amber-300 z-30 flex flex-col items-center justify-center"
              >
                <TraditionalRakhi size={48} className="mb-2" />
                <span className="font-display text-lg text-rose-900 font-bold">
                  Challenge Awaits!
                </span>
                <span className="text-xs text-rose-700 font-medium">Opening your special invitation...</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Top Envelope Header */}
          <div className="relative z-10 flex items-center justify-between w-full">
            <GlowingDiya className="w-7 h-7" />
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30">
              <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
              <span className="text-[11px] font-semibold text-amber-200 tracking-wider uppercase">
                Rakhi Special Delivery
              </span>
            </div>
            <GlowingDiya className="w-7 h-7" />
          </div>

          {/* Centerpiece Text & Wax Seal */}
          <div className="relative z-10 my-auto flex flex-col items-center">
            {/* Wax Seal / Rakhi Medallion */}
            <motion.div
              animate={isOpening ? { scale: [1, 1.4, 0], rotate: 45, opacity: [1, 1, 0] } : { scale: [1, 1.05, 1] }}
              transition={isOpening ? { duration: 0.6 } : { duration: 3, repeat: Infinity }}
              className="relative my-2 cursor-pointer"
              onClick={handleOpenEnvelope}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-red-600 via-rose-600 to-red-800 flex items-center justify-center shadow-lg border-2 border-amber-300 text-white font-bold">
                <TraditionalRakhi size={52} />
              </div>
              {!sealBroken && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-amber-400 text-[#250416] text-[9px] font-extrabold uppercase tracking-wider shadow">
                  SEALED
                </div>
              )}
            </motion.div>

            {/* Envelope Text from Prompt */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display gold-gradient-text tracking-wide drop-shadow-md mt-2">
              For My Dearest Sister 💝
            </h1>

            {/* Prominent From Brother Vinay Badge */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500/25 via-rose-500/25 to-amber-500/25 border border-amber-300/60 text-amber-200 text-xs sm:text-sm font-bold shadow-md mt-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>From Your Brother Vinay 👦✨</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            </motion.div>

            {sisterName && sisterName !== "Sis" && (
              <p className="text-xs sm:text-sm font-semibold text-rose-300/90 mt-1">
                To: <span className="text-amber-300 font-bold">{sisterName}</span>
              </p>
            )}

            {/* Subtitle from Prompt */}
            <p className="text-sm sm:text-base text-pink-100/90 font-medium mt-2.5 max-w-sm drop-shadow">
              A little Raksha Bandhan surprise is waiting inside...
            </p>
          </div>

          {/* Bottom Satin Ribbon effect */}
          <div className="relative z-10 w-full flex items-center justify-center">
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* Large Interactive CTA Button from Prompt */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-6 flex flex-col items-center gap-3 w-full max-w-md"
      >
        <button
          id="open-envelope-button"
          onClick={handleOpenEnvelope}
          disabled={isOpening}
          className="group relative w-full sm:w-auto px-8 sm:px-12 py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 hover:from-rose-500 hover:via-pink-500 hover:to-amber-400 text-white font-extrabold text-lg sm:text-xl tracking-wide shadow-xl hover:shadow-rose-500/40 border border-amber-300/40 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-3"
        >
          <MailOpen className="w-6 h-6 text-amber-200 group-hover:rotate-12 transition-transform duration-300" />
          <span>{isOpening ? "OPENING SURPRISE..." : "OPEN THE ENVELOPE 💌"}</span>
          <Sparkles className="w-5 h-5 text-amber-200 animate-pulse" />
        </button>

        <p className="text-xs text-pink-300/70 flex items-center gap-1 font-medium">
          <span>✨ Click to break the wax seal & reveal your invitation</span>
        </p>
      </motion.div>
    </div>
  );
};
