import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Gift, Heart, Sparkles, Copy, Check, Edit3, RotateCcw, Share2, Award, Download } from 'lucide-react';
import { sounds } from '../utils/audio';
import { TraditionalRakhi, GlowingDiya } from './RakhiDecorations';
import { DEFAULT_GIFT_CONFIG } from '../types';

interface GiftRevealScreenProps {
  sisterName: string;
  onRestart: () => void;
  giftConfig: typeof DEFAULT_GIFT_CONFIG;
  onUpdateGiftConfig: (newConfig: typeof DEFAULT_GIFT_CONFIG) => void;
}

export const GiftRevealScreen: React.FC<GiftRevealScreenProps> = ({
  sisterName,
  onRestart,
  giftConfig,
  onUpdateGiftConfig,
}) => {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(giftConfig.giftTitle);
  const [editedDetails, setEditedDetails] = useState(giftConfig.giftDetails);
  const [boxUnwrapped, setBoxUnwrapped] = useState(false);

  useEffect(() => {
    // Grand gift reveal sparkles & confetti
    sounds.playGiftSparkle();
    
    const burstConfetti = () => {
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5, x: 0.5 },
          colors: ['#fbbf24', '#f43f5e', '#ec4899', '#fde047', '#a855f7', '#60a5fa'],
        });
      } catch {
        // Fallback
      }
    };

    burstConfetti();
    const interval = setInterval(burstConfetti, 3500);

    setTimeout(() => {
      setBoxUnwrapped(true);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  const handleCopyMessage = () => {
    const fullText = `🎀 Raksha Bandhan Special Surprise 🎀\n\nTo ${sisterName || "Sis"}:\n\n${giftConfig.personalLetter}\n\n${giftConfig.giftTitle}\n${giftConfig.giftDetails}`;
    navigator.clipboard.writeText(fullText).then(() => {
      setCopied(true);
      sounds.playClick();
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleSaveCustomGift = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGiftConfig({
      ...giftConfig,
      giftTitle: editedTitle.trim() || giftConfig.giftTitle,
      giftDetails: editedDetails.trim() || giftConfig.giftDetails,
    });
    setIsEditing(false);
    sounds.playCorrect();
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-65px)] px-3 sm:px-6 py-6 sm:py-10 max-w-4xl mx-auto text-center">
      {/* Top Rakhi & Diya Festive Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 sm:gap-6 mb-4"
      >
        <GlowingDiya className="w-8 h-8" />
        <TraditionalRakhi size={68} />
        <GlowingDiya className="w-8 h-8" />
      </motion.div>

      {/* Main Festive Reveal Parchment */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative w-full rounded-3xl bg-gradient-to-b from-[#3d0829] via-[#2a041c] to-[#180112] p-6 sm:p-10 border-2 border-amber-400/50 shadow-2xl overflow-hidden"
        style={{
          boxShadow: '0 30px 70px -15px rgba(0, 0, 0, 0.9), inset 0 0 40px rgba(251, 191, 36, 0.2)',
        }}
      >
        {/* Golden Ornate Corner Filigrees */}
        <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-amber-400/80 rounded-tl-xl pointer-events-none" />
        <div className="absolute top-3 right-3 w-10 h-10 border-t-2 border-r-2 border-amber-400/80 rounded-tr-xl pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-10 h-10 border-b-2 border-l-2 border-amber-400/80 rounded-bl-xl pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-amber-400/80 rounded-br-xl pointer-events-none" />

        {/* Heading from Prompt */}
        <motion.h1
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display gold-gradient-text tracking-wide drop-shadow-md mb-4"
        >
          Happy Raksha Bandhan, {sisterName || "Sis"}! ❤️
        </motion.h1>

        {/* Heartfelt Message Box from Prompt */}
        <div className="relative bg-black/40 rounded-3xl p-6 sm:p-8 border border-amber-400/30 mb-8 backdrop-blur-md text-left sm:text-center shadow-inner">
          <p className="text-base sm:text-xl text-pink-100/95 leading-relaxed font-medium">
            "No matter how much we fight, argue, annoy each other, or steal each other's things, you'll always be my sister and one of the most special people in my life.
            <br /><br />
            This little test was just an excuse to make you smile.
            <br />
            <strong>Happy Raksha Bandhan! 🥰🎀</strong>"
          </p>
        </div>

        {/* The Official Customizable Gift Box Announcement */}
        <div className="relative w-full rounded-2xl bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-amber-500/20 p-5 sm:p-7 border-2 border-amber-400/60 shadow-xl mb-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Gift className="w-6 h-6 text-amber-300 animate-bounce" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-amber-300">
              Official Unlocked Gift
            </span>
            <Gift className="w-6 h-6 text-amber-300 animate-bounce" />
          </div>

          {/* Gift Title from Prompt */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-2 drop-shadow">
            🎁 YOUR GIFT: {giftConfig.giftTitle}
          </h2>

          <p className="text-sm sm:text-base text-pink-200/90 font-medium max-w-xl mx-auto">
            {giftConfig.giftDetails}
          </p>

          {/* Customize Button for Brother */}
          <div className="mt-4 flex justify-center">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 hover:bg-black/50 text-amber-300/80 hover:text-amber-200 border border-amber-400/30 text-xs font-semibold transition-all cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditing ? "Close Customizer" : "Customize Gift Message"}</span>
            </button>
          </div>

          {/* Inline Gift Customizer Form */}
          <AnimatePresence>
            {isEditing && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleSaveCustomGift}
                className="mt-4 p-4 rounded-xl bg-black/60 border border-amber-400/40 text-left flex flex-col gap-3"
              >
                <span className="text-xs font-bold text-amber-300 uppercase">
                  Customize the Actual Gift Text:
                </span>
                <div>
                  <label className="text-[11px] text-pink-200 block mb-1">Gift Headline:</label>
                  <input
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-pink-950/70 border border-pink-500/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    placeholder="e.g. One very special surprise from your annoying but loving brother ❤️"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-pink-200 block mb-1">Gift Description / Details:</label>
                  <textarea
                    rows={2}
                    value={editedDetails}
                    onChange={(e) => setEditedDetails(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-pink-950/70 border border-pink-500/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    placeholder="e.g. Check your phone for the real voucher + cash in person! 🍫🎁"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-3 py-1.5 rounded-lg bg-gray-800 text-gray-300 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-rose-500 text-white text-xs font-bold shadow-md hover:brightness-110"
                  >
                    Save Gift
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Action Button Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6">
          <button
            id="copy-greeting-button"
            onClick={handleCopyMessage}
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-rose-600/40 active:scale-95 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-300" /> : <Copy className="w-5 h-5" />}
            <span>{copied ? "Copied to Clipboard! 💖" : "Copy Sweet Note 💌"}</span>
          </button>

          <button
            id="replay-experience-button"
            onClick={onRestart}
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-purple-950/80 hover:bg-purple-900 text-purple-200 font-bold text-sm sm:text-base border border-purple-500/40 shadow-lg active:scale-95 transition-all cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Replay From Envelope 💌</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
