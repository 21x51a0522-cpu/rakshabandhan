import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Award, Timer, Sparkles } from 'lucide-react';
import { QuizQuestion, QuizState, TOTAL_QUESTIONS } from '../types';
import { sounds } from '../utils/audio';

interface QuizScreenProps {
  questions: QuizQuestion[];
  quizState: QuizState;
  onSelectOption: (optionIndex: number) => void;
  onNextQuestion: () => void;
  sisterName: string;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  questions,
  quizState,
  onSelectOption,
  onNextQuestion,
  sisterName,
}) => {
  const currentQuestion = questions[quizState.currentQuestionIndex];
  const optionLabels = ['A', 'B', 'C', 'D'];
  const [secondsRemaining, setSecondsRemaining] = useState<number>(5);

  // When answer is revealed, count down exactly 5 seconds and automatically advance to next question
  useEffect(() => {
    if (!quizState.isAnswerRevealed) {
      setSecondsRemaining(5);
      return;
    }

    setSecondsRemaining(5);

    const interval = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onNextQuestion();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [quizState.isAnswerRevealed, onNextQuestion]);

  const handleOptionClick = (index: number) => {
    if (quizState.isAnswerRevealed) return; // Prevent double answering
    
    const isCorrect = index === currentQuestion.correctOptionIndex;
    if (isCorrect) {
      sounds.playCorrect();
      try {
        confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.7 },
          colors: ['#34d399', '#fbbf24', '#f43f5e'],
          disableForReducedMotion: true,
        });
      } catch {
        // Fallback
      }
    } else {
      sounds.playWrong();
    }

    onSelectOption(index);
  };

  const progressPercentage = ((quizState.currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100;

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-65px)] px-3 sm:px-4 py-4 sm:py-6 max-w-3xl mx-auto">
      {/* Top Header Card: Question Count, Progress Bar & Live Score */}
      <div className="w-full bg-[#2a0820]/90 backdrop-blur-md rounded-2xl p-4 border border-amber-500/30 shadow-lg mb-4 sm:mb-6">
        <div className="flex items-center justify-between mb-2.5">
          {/* Question Number Badge */}
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs sm:text-sm font-bold border border-rose-500/40">
              Question {quizState.currentQuestionIndex + 1} of {TOTAL_QUESTIONS}
            </span>
            <span className="text-xs text-amber-300/80 font-semibold hidden sm:inline">
              • For {sisterName || "Sister"}
            </span>
          </div>

          {/* Current Score Pill */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs sm:text-sm font-extrabold shadow-sm">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Score: <strong className="text-white text-base">{quizState.score}</strong> / {quizState.currentQuestionIndex + (quizState.isAnswerRevealed ? 1 : 0)}</span>
          </div>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="w-full h-2.5 bg-black/40 rounded-full overflow-hidden p-0.5 border border-amber-500/20">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 rounded-full shadow-md"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Main Scenario Question Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.35 }}
          className="w-full flex flex-col gap-4"
        >
          {/* Question Prompt Card */}
          <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#3b0927] to-[#200416] p-5 sm:p-7 border-2 border-amber-400/35 shadow-xl">
            {/* Indian Ornate corner brackets */}
            <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-amber-400/50 rounded-tl-lg pointer-events-none" />
            <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-amber-400/50 rounded-tr-lg pointer-events-none" />

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🤔</span>
              <span className="text-xs uppercase tracking-wider font-bold text-pink-300/80">
                {currentQuestion.subtitle || "Vinay's Question"}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl md:text-2xl font-bold font-display text-white leading-snug drop-shadow">
              "{currentQuestion.scenario}"
            </h2>
          </div>

          {/* Four Answer Choice Buttons */}
          <div className="grid grid-cols-1 gap-3 w-full">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = quizState.selectedOptionIndex === idx;
              const isCorrect = idx === currentQuestion.correctOptionIndex;
              const isRevealed = quizState.isAnswerRevealed;

              let buttonStyle = "bg-[#25071e]/90 hover:bg-[#340c2b] border-purple-500/30 text-pink-100";
              let badgeStyle = "bg-purple-900/60 text-purple-200 border-purple-400/30";

              if (isRevealed) {
                if (isCorrect) {
                  buttonStyle = "bg-emerald-950/90 border-emerald-400 text-white shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-400/50";
                  badgeStyle = "bg-emerald-500 text-white font-extrabold";
                } else if (isSelected && !isCorrect) {
                  buttonStyle = "bg-rose-950/90 border-rose-500 text-rose-100 shadow-md ring-2 ring-rose-500/40";
                  badgeStyle = "bg-rose-600 text-white font-extrabold";
                } else {
                  buttonStyle = "bg-black/30 border-gray-700/40 text-gray-400 opacity-60";
                  badgeStyle = "bg-gray-800 text-gray-400";
                }
              }

              return (
                <motion.button
                  key={idx}
                  id={`quiz-option-${idx}`}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isRevealed}
                  whileHover={!isRevealed ? { scale: 1.015, x: 2 } : {}}
                  whileTap={!isRevealed ? { scale: 0.98 } : {}}
                  className={`w-full text-left p-4 sm:p-4.5 rounded-2xl border transition-all duration-200 flex items-start justify-between gap-3 shadow-md ${
                    isRevealed ? "cursor-default" : "cursor-pointer"
                  } ${buttonStyle}`}
                >
                  <div className="flex items-start gap-3 w-full">
                    {/* Option Alphabet Badge */}
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 border ${badgeStyle}`}>
                      {optionLabels[idx]}
                    </span>

                    {/* Option Text */}
                    <div className="flex-1 pt-0.5">
                      <p className="text-sm sm:text-base font-semibold leading-snug">
                        {option.text}
                      </p>
                      
                      {/* Detailed Feedback if revealed */}
                      {isRevealed && (isSelected || isCorrect) && (
                        <p className={`text-xs mt-1.5 font-medium ${isCorrect ? 'text-emerald-300 font-bold' : 'text-rose-300'}`}>
                          {option.feedback}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Icon Indicator for Correct/Wrong */}
                  <div className="shrink-0 pt-0.5">
                    {isRevealed && isCorrect && (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 animate-bounce" />
                    )}
                    {isRevealed && isSelected && !isCorrect && (
                      <XCircle className="w-6 h-6 text-rose-400" />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Automatic 5-Second Countdown & Commentary Banner */}
          <AnimatePresence>
            {quizState.isAnswerRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full rounded-2xl bg-gradient-to-r from-amber-950/90 via-purple-950/90 to-rose-950/90 p-4 border-2 border-amber-400/50 shadow-2xl flex flex-col gap-3"
              >
                {/* Brother's Commentary */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/50 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xl">👦</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-xs uppercase font-black text-amber-300 tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Vinay's Note:</span>
                    </span>
                    <p className="text-xs sm:text-sm text-pink-100 italic mt-0.5 font-medium">
                      "{currentQuestion.brotherNote}"
                    </p>
                  </div>
                </div>

                {/* 5-Second Auto Progress Bar & Indicator */}
                <div className="pt-2 border-t border-amber-500/30 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs text-amber-200 font-bold">
                    <span className="flex items-center gap-1.5">
                      <Timer className="w-4 h-4 text-amber-400 animate-spin-slow" />
                      <span>
                        {quizState.currentQuestionIndex < TOTAL_QUESTIONS - 1
                          ? `Next question in ${secondsRemaining}s...`
                          : `Calculating final score in ${secondsRemaining}s...`}
                      </span>
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300">
                      Auto-Advancing ⏩
                    </span>
                  </div>

                  {/* 5-Second Visual Drain Bar */}
                  <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-amber-400 to-rose-500"
                      initial={{ width: "100%" }}
                      animate={{ width: "0%" }}
                      transition={{ duration: 5, ease: "linear" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
