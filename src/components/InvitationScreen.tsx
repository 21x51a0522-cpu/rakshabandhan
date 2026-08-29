import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, ArrowRight, ShieldCheck, Gift, User, Crown, AlertCircle } from 'lucide-react';
import { sounds } from '../utils/audio';
import { TraditionalRakhi, GlowingDiya } from './RakhiDecorations';
import { PASSING_SCORE, TOTAL_QUESTIONS } from '../types';

interface InvitationScreenProps {
  onAccept: () => void;
  sisterName: string;
  onUpdateSisterName: (name: string) => void;
}

export const InvitationScreen: React.FC<InvitationScreenProps> = ({
  onAccept,
  sisterName,
  onUpdateSisterName,
}) => {
  const [enteredName, setEnteredName] = useState(sisterName && sisterName !== "Sis" ? sisterName : "");
  const [hasError, setHasError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = enteredName.trim();
    if (!cleanName) {
      setHasError(true);
      sounds.playWrong();
      if (inputRef.current) {
        inputRef.current.focus();
      }
      return;
    }

    setHasError(false);
    onUpdateSisterName(cleanName);
    sounds.playClick();
    onAccept();
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-65px)] px-3 sm:px-4 py-6 sm:py-8 max-w-3xl mx-auto">
      {/* Top Floating Festive Garland with VINAY Branding */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 mb-3"
      >
        <GlowingDiya className="w-6 h-6" />
        <div className="flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-black tracking-widest uppercase shadow-md">
          <Crown className="w-3.5 h-3.5 text-amber-400" />
          <span>VINAY'S ROYAL DECREE</span>
        </div>
        <GlowingDiya className="w-6 h-6" />
      </motion.div>

      {/* Main Royal Parchment / Festive Card */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative w-full rounded-3xl bg-gradient-to-b from-[#3a0827] via-[#28051b] to-[#1a0212] p-5 sm:p-9 border-2 border-amber-400/45 shadow-2xl overflow-hidden"
        style={{
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.8), inset 0 0 30px rgba(251, 191, 36, 0.2)',
        }}
      >
        {/* Ornate corner decorations */}
        <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-amber-400/70 rounded-tl-xl pointer-events-none" />
        <div className="absolute top-3 right-3 w-10 h-10 border-t-2 border-r-2 border-amber-400/70 rounded-tr-xl pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-10 h-10 border-b-2 border-l-2 border-amber-400/70 rounded-bl-xl pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-amber-400/70 rounded-br-xl pointer-events-none" />

        {/* Center Rakhi motif */}
        <div className="flex justify-center mb-2">
          <TraditionalRakhi size={62} />
        </div>

        {/* Big Bold VINAY Theme Heading */}
        <div className="text-center mb-4">
          <h2 className="text-3xl sm:text-5xl font-black font-royal gold-gradient-text tracking-wider drop-shadow-md">
            VINAY'S
          </h2>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display text-white tracking-wide drop-shadow-md mt-0.5">
            🎀 Raksha Bandhan Sister Challenge 🎀
          </h1>
        </div>

        {/* Message */}
        <div className="relative bg-black/35 rounded-2xl p-4 sm:p-6 border border-amber-500/25 mb-6 backdrop-blur-sm text-center">
          <p className="text-base sm:text-lg text-pink-100/95 leading-relaxed font-medium">
            Dear Sister,<br />
            This Raksha Bandhan, before you receive your gift from <strong>Vinay</strong>, you have to prove that you truly deserve it! 😌😂<br />
            You have been selected for a very important 10-question challenge.
          </p>
        </div>

        {/* The 3 Target Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          {/* Badge 1: 10 Questions */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-br from-rose-950/60 to-rose-900/30 border border-rose-500/30 shadow-md">
            <div className="w-9 h-9 rounded-xl bg-rose-500/20 flex items-center justify-center shrink-0 border border-rose-500/40">
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            </div>
            <div className="text-left">
              <div className="text-sm font-extrabold text-white">
                {TOTAL_QUESTIONS} Questions ❤️
              </div>
              <div className="text-[10px] text-rose-300/80">
                Sibling scenarios & roasts
              </div>
            </div>
          </div>

          {/* Badge 2: 7 Points Required */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-br from-amber-950/60 to-amber-900/30 border border-amber-500/30 shadow-md">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/40">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
            </div>
            <div className="text-left">
              <div className="text-sm font-extrabold text-white">
                {PASSING_SCORE} Points Required 🎁
              </div>
              <div className="text-[10px] text-amber-300/80">
                Score needed to qualify
              </div>
            </div>
          </div>

          {/* Badge 3: Special Gift Waiting */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-br from-purple-950/60 to-purple-900/30 border border-purple-500/30 shadow-md">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/40">
              <Gift className="w-4 h-4 text-purple-300" />
            </div>
            <div className="text-left">
              <div className="text-sm font-extrabold text-white">
                One Special Gift 🎀
              </div>
              <div className="text-[10px] text-purple-300/80">
                Waiting in Vinay's vault
              </div>
            </div>
          </div>
        </div>

        {/* Required Sister Name Registration Form */}
        <form onSubmit={handleStart} className="w-full mb-2">
          <div className="relative rounded-2xl bg-gradient-to-b from-rose-950/60 to-purple-950/70 border-2 border-amber-400/40 p-4 sm:p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-2 text-left">
              <User className="w-4 h-4 text-amber-300" />
              <label htmlFor="sister-name-input" className="text-xs sm:text-sm font-extrabold text-amber-200 uppercase tracking-wide">
                Enter Sister's Name to Begin <span className="text-rose-400">*</span>
              </label>
            </div>

            <div className="relative">
              <input
                id="sister-name-input"
                ref={inputRef}
                type="text"
                value={enteredName}
                onChange={(e) => {
                  setEnteredName(e.target.value);
                  if (hasError) setHasError(false);
                }}
                maxLength={30}
                placeholder="What is your name? (e.g. Priya, Sneha, Ananya)"
                className={`w-full px-4 py-3 sm:py-3.5 rounded-xl bg-black/50 border text-white text-sm sm:text-base font-semibold placeholder:text-pink-300/40 focus:outline-none transition-all ${
                  hasError
                    ? 'border-rose-500 ring-2 ring-rose-500/50 bg-rose-950/40'
                    : 'border-amber-400/50 focus:ring-2 focus:ring-amber-300 focus:border-amber-300'
                }`}
              />
            </div>

            <AnimatePresence>
              {hasError && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 mt-2 text-rose-300 text-xs font-semibold"
                >
                  <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Please enter your name so Brother Vinay knows his challenger! 💖</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Button */}
          <div className="flex flex-col items-center mt-6">
            <button
              id="accept-challenge-button"
              type="submit"
              className="group relative w-full sm:w-auto px-8 sm:px-14 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-pink-600 hover:from-amber-400 hover:via-rose-400 hover:to-pink-500 text-white font-extrabold text-lg sm:text-xl tracking-wide shadow-xl hover:shadow-pink-500/40 border border-amber-200/40 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-3"
            >
              <Sparkles className="w-5 h-5 text-amber-200 animate-spin-slow" />
              <span>ACCEPT THE CHALLENGE ✨</span>
              <ArrowRight className="w-5 h-5 text-amber-200 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <p className="text-xs text-pink-300/60 mt-3 font-medium text-center">
              No cheating allowed! Vinay designed every tricky question 👁️😆
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
