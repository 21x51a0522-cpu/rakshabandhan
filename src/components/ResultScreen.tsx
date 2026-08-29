import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Gift, RotateCcw, Sparkles, Award, Crown, ChevronDown, ChevronUp, Camera, HeartHandshake } from 'lucide-react';
import { PASSING_SCORE, TOTAL_QUESTIONS, QuizState, QuizQuestion } from '../types';
import { sounds } from '../utils/audio';
import { TraditionalRakhi, GlowingDiya } from './RakhiDecorations';

interface ResultScreenProps {
  quizState: QuizState;
  questions: QuizQuestion[];
  sisterName: string;
  onClaimGift: () => void;
  onRetry: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  quizState,
  questions,
  sisterName,
  onClaimGift,
  onRetry,
}) => {
  const isPassed = quizState.score >= PASSING_SCORE;
  const [showAnswersBreakdown, setShowAnswersBreakdown] = useState(false);

  useEffect(() => {
    if (isPassed) {
      sounds.playFanfare();
      try {
        const count = 200;
        const defaults = {
          origin: { y: 0.6 },
          colors: ['#fbbf24', '#f43f5e', '#ec4899', '#fde047', '#a855f7', '#10b981'],
        };

        const fire = (particleRatio: number, opts: confetti.Options) => {
          confetti({
            ...defaults,
            ...opts,
            particleCount: Math.floor(count * particleRatio),
          });
        };

        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
      } catch {
        // Fallback
      }
    } else {
      sounds.playWrong();
    }
  }, [isPassed]);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-65px)] px-3 sm:px-4 py-6 sm:py-8 max-w-3xl mx-auto text-center">
      {/* Top Diya Garland */}
      <div className="flex items-center gap-4 mb-3">
        <GlowingDiya className="w-6 h-6" />
        <TraditionalRakhi size={48} />
        <GlowingDiya className="w-6 h-6" />
      </div>

      {/* Main Result Card */}
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full rounded-3xl bg-gradient-to-b from-[#3a0827] via-[#28051c] to-[#1a0213] p-5 sm:p-9 border-2 border-amber-400/45 shadow-2xl overflow-hidden"
        style={{
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.8), inset 0 0 35px rgba(251, 191, 36, 0.2)',
        }}
      >
        {/* Corner Motifs */}
        <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-400/60 rounded-tl-xl pointer-events-none" />
        <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-400/60 rounded-tr-xl pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-400/60 rounded-bl-xl pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-400/60 rounded-br-xl pointer-events-none" />

        {isPassed ? (
          /* ================= SUCCESS STATE (Score >= 7) ================= */
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-black tracking-widest uppercase mb-2">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              <span>OFFICIALLY APPROVED BY BROTHER VINAY</span>
            </div>

            {/* Title */}
            <motion.h1
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="text-2xl sm:text-4xl font-extrabold font-display text-amber-300 drop-shadow-lg mb-1"
            >
              🎉 CONGRATULATIONS, {sisterName ? sisterName.toUpperCase() : "SIS"}! 🎉
            </motion.h1>

            {/* Score pill */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-lg sm:text-xl font-extrabold my-2 shadow-inner">
              <Award className="w-5 h-5 text-emerald-400" />
              <span>You scored <strong className="text-white text-2xl">{quizState.score}</strong>/{TOTAL_QUESTIONS}!</span>
            </div>

            {/* MANDATORY PROMINENT INSTRUCTION: Send screenshot to Vinay to get gift */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full my-3.5 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-amber-950/80 to-emerald-950/80 border-2 border-emerald-400/60 shadow-xl text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-1.5">
                <Camera className="w-5 h-5 text-emerald-300 animate-pulse" />
                <span className="text-sm sm:text-base font-black text-emerald-300 uppercase tracking-wide">
                  📸 NEXT STEP TO CLAIM YOUR GIFT:
                </span>
              </div>
              <p className="text-base sm:text-lg font-bold text-white leading-snug">
                Send a screenshot of this screen to <span className="text-amber-300 underline underline-offset-4 decoration-amber-400 font-extrabold">Vinay</span> to get your gift! 🎁✨
              </p>
              <p className="text-xs sm:text-sm text-emerald-200/90 mt-1 font-medium">
                Take a quick screenshot now and share it on WhatsApp/Chat with Vinay!
              </p>
            </motion.div>

            {/* Large Animated 3D Gift Box */}
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, -2, 2, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative my-2 cursor-pointer group"
              onClick={onClaimGift}
            >
              <div className="absolute -inset-6 bg-gradient-to-r from-amber-400/30 via-rose-500/30 to-pink-500/30 rounded-full blur-2xl group-hover:blur-3xl transition-all" />

              <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-rose-500 via-pink-600 to-amber-500 p-1 shadow-2xl border-2 border-amber-300 flex items-center justify-center">
                {/* Gift Ribbon Wraps */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 sm:h-6 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 border-y border-amber-500 shadow-sm" />
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 sm:w-6 bg-gradient-to-b from-amber-300 via-yellow-200 to-amber-400 border-x border-amber-500 shadow-sm" />

                {/* Bow */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1">
                  <div className="w-6 h-6 rounded-full border-4 border-yellow-200 bg-amber-400 rotate-45 shadow-md" />
                  <div className="w-6 h-6 rounded-full border-4 border-yellow-200 bg-amber-400 -rotate-45 shadow-md" />
                </div>

                <Gift className="w-12 h-12 sm:w-14 sm:h-14 text-white drop-shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-300" />
              </div>

              <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-amber-300 font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                <span>Tap to view gift letter</span>
                <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
              </div>
            </motion.div>

            {/* Button: VIEW GIFT LETTER & CERTIFICATE 🎁 */}
            <motion.button
              id="claim-gift-button"
              onClick={onClaimGift}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-1 px-8 sm:px-12 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-rose-500 to-pink-600 hover:from-amber-300 hover:via-rose-400 hover:to-pink-500 text-white font-extrabold text-base sm:text-lg tracking-wide shadow-2xl hover:shadow-rose-500/50 border border-amber-200/50 cursor-pointer flex items-center justify-center gap-2.5"
            >
              <Gift className="w-5 h-5 text-amber-200" />
              <span>VIEW GIFT & LETTER 🎁</span>
              <Sparkles className="w-4 h-4 text-amber-200" />
            </motion.button>
          </div>
        ) : (
          /* ================= FAILED STATE (Score < 7) ================= */
          <div className="flex flex-col items-center">
            {/* Title */}
            <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-rose-400 drop-shadow-lg mb-1">
              😈 OOPS, {sisterName ? sisterName.toUpperCase() : "SIS"}!
            </h1>

            <p className="text-xs sm:text-sm text-pink-200/80 mb-2">
              Challenged by Brother <strong className="text-amber-300 font-bold">Vinay</strong>
            </p>

            {/* Score */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-200 text-lg sm:text-xl font-extrabold my-2">
              <Award className="w-5 h-5 text-rose-400" />
              <span>You scored <strong className="text-white text-2xl">{quizState.score}</strong>/{TOTAL_QUESTIONS}</span>
            </div>

            {/* MANDATORY PROMINENT INSTRUCTION: If not 7 points, can request for a chocolate */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full my-3.5 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-950/90 via-rose-950/90 to-amber-950/90 border-2 border-amber-400/60 shadow-xl text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-1.5">
                <HeartHandshake className="w-5 h-5 text-amber-300" />
                <span className="text-sm sm:text-base font-black text-amber-300 uppercase tracking-wide">
                  🍫 CONSOLATION SWEET TREAT:
                </span>
              </div>
              <p className="text-base sm:text-lg font-extrabold text-white leading-snug">
                Didn't get 7 points? Send a screenshot to <span className="text-amber-300 underline underline-offset-4 decoration-amber-400">Vinay</span> to request for a chocolate! 🍫🥺
              </p>
              <p className="text-xs sm:text-sm text-pink-200/90 mt-1 font-medium">
                You need 7 points for the grand gift, but Vinay is sweet enough to give you a chocolate if you send this screenshot! 🍫💖
              </p>
            </motion.div>

            {/* Button: TRY AGAIN 🔄 */}
            <button
              id="try-again-button"
              onClick={onRetry}
              className="px-8 sm:px-12 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white font-extrabold text-sm sm:text-base tracking-wide shadow-xl border border-pink-400/40 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>RETRY TO SCORE 7+ POINTS 🔄</span>
            </button>
          </div>
        )}

        {/* Review Questions & Answers Toggle */}
        <div className="mt-6 pt-5 border-t border-amber-500/20 text-left">
          <div className="flex items-center justify-between gap-2 mb-2">
            <button
              onClick={() => setShowAnswersBreakdown(!showAnswersBreakdown)}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-pink-950/40 hover:bg-pink-950/70 border border-pink-500/20 text-xs sm:text-sm font-semibold text-pink-200 transition-all cursor-pointer"
            >
              <span>
                {showAnswersBreakdown ? "Hide" : "Review"} All 10 Questions ({quizState.score}/{TOTAL_QUESTIONS} Correct)
              </span>
              {showAnswersBreakdown ? <ChevronUp className="w-4 h-4 text-pink-300" /> : <ChevronDown className="w-4 h-4 text-pink-300" />}
            </button>
          </div>

          <AnimatePresence>
            {showAnswersBreakdown && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 space-y-2.5 max-h-80 overflow-y-auto pr-1"
              >
                {questions.map((q, idx) => {
                  const ansRecord = quizState.answers.find((a) => a.questionId === q.id);
                  const selectedIdx = ansRecord ? ansRecord.selectedOption : 0;
                  const selectedOpt = q.options[selectedIdx];
                  const isCorrect = ansRecord ? ansRecord.isCorrect : false;

                  return (
                    <div
                      key={q.id}
                      className={`p-3 rounded-xl border text-xs text-left ${
                        isCorrect
                          ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-100'
                          : 'bg-rose-950/30 border-rose-500/30 text-rose-100'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-white text-xs">
                          Q{idx + 1}: {q.scenario}
                        </span>
                        <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          isCorrect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                        }`}>
                          {isCorrect ? 'Correct ✅' : 'Incorrect ❌'}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-col gap-1 text-[11px]">
                        <div>
                          <span className="text-pink-300/80">Her Answer: </span>
                          <span className="font-semibold text-white">{selectedOpt ? `${selectedOpt.emoji} ${selectedOpt.text}` : 'Not answered'}</span>
                        </div>
                        {!isCorrect && (
                          <div>
                            <span className="text-amber-300/80">Brother Approved: </span>
                            <span className="font-semibold text-amber-200">
                              {q.options[q.correctOptionIndex]?.emoji} {q.options[q.correctOptionIndex]?.text}
                            </span>
                          </div>
                        )}
                        <div className="text-pink-200/90 italic mt-0.5">
                          💬 Vinay's Note: "{q.brotherNote}"
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
