import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FestiveBackground } from './components/FestiveBackground';
import { HeaderBar } from './components/HeaderBar';
import { EnvelopeScreen } from './components/EnvelopeScreen';
import { InvitationScreen } from './components/InvitationScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { GiftRevealScreen } from './components/GiftRevealScreen';
import { QUIZ_QUESTIONS } from './data/quizData';
import {
  ScreenState,
  QuizState,
  DEFAULT_GIFT_CONFIG,
  TOTAL_QUESTIONS,
} from './types';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('envelope');
  const [sisterName, setSisterName] = useState<string>('');
  const [giftConfig, setGiftConfig] = useState(DEFAULT_GIFT_CONFIG);

  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestionIndex: 0,
    selectedOptionIndex: null,
    isAnswerRevealed: false,
    score: 0,
    answers: [],
  });

  const handleEnvelopeOpened = () => {
    setScreen('invitation');
  };

  const handleAcceptChallenge = () => {
    setQuizState({
      currentQuestionIndex: 0,
      selectedOptionIndex: null,
      isAnswerRevealed: false,
      score: 0,
      answers: [],
    });
    setScreen('quiz');
  };

  const handleSelectOption = (optionIndex: number) => {
    if (quizState.isAnswerRevealed) return;

    const currentQuestion = QUIZ_QUESTIONS[quizState.currentQuestionIndex];
    const isCorrect = optionIndex === currentQuestion.correctOptionIndex;

    setQuizState((prev) => ({
      ...prev,
      selectedOptionIndex: optionIndex,
      isAnswerRevealed: true,
      score: isCorrect ? prev.score + 1 : prev.score,
      answers: [
        ...prev.answers,
        {
          questionId: currentQuestion.id,
          selectedOption: optionIndex,
          isCorrect,
        },
      ],
    }));
  };

  const handleNextQuestion = () => {
    if (quizState.currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setQuizState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedOptionIndex: null,
        isAnswerRevealed: false,
      }));
    } else {
      setScreen('result');
    }
  };

  const handleClaimGift = () => {
    setScreen('gift-reveal');
  };

  const handleRetryQuiz = () => {
    setQuizState({
      currentQuestionIndex: 0,
      selectedOptionIndex: null,
      isAnswerRevealed: false,
      score: 0,
      answers: [],
    });
    setScreen('quiz');
  };

  const handleFullReset = () => {
    setQuizState({
      currentQuestionIndex: 0,
      selectedOptionIndex: null,
      isAnswerRevealed: false,
      score: 0,
      answers: [],
    });
    setScreen('envelope');
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden">
      {/* Festive Visual Background */}
      <FestiveBackground />

      {/* Header Bar */}
      <HeaderBar
        sisterName={sisterName}
      />

      {/* Main Interactive Screen with Page Transitions */}
      <main className="flex-1 flex flex-col justify-center relative z-10">
        <AnimatePresence mode="wait">
          {screen === 'envelope' && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <EnvelopeScreen
                onOpenComplete={handleEnvelopeOpened}
                sisterName={sisterName}
              />
            </motion.div>
          )}

          {screen === 'invitation' && (
            <motion.div
              key="invitation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <InvitationScreen
                onAccept={handleAcceptChallenge}
                sisterName={sisterName}
                onUpdateSisterName={setSisterName}
              />
            </motion.div>
          )}

          {screen === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <QuizScreen
                questions={QUIZ_QUESTIONS}
                quizState={quizState}
                onSelectOption={handleSelectOption}
                onNextQuestion={handleNextQuestion}
                sisterName={sisterName}
              />
            </motion.div>
          )}

          {screen === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <ResultScreen
                quizState={quizState}
                questions={QUIZ_QUESTIONS}
                sisterName={sisterName}
                onClaimGift={handleClaimGift}
                onRetry={handleRetryQuiz}
              />
            </motion.div>
          )}

          {screen === 'gift-reveal' && (
            <motion.div
              key="gift-reveal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <GiftRevealScreen
                sisterName={sisterName}
                onRestart={handleFullReset}
                giftConfig={giftConfig}
                onUpdateGiftConfig={setGiftConfig}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Festive Sibling Footer */}
      <footer className="relative z-20 py-3 text-center text-xs text-pink-300/70 border-t border-amber-500/15 bg-[#120312]/60 backdrop-blur-sm">
        <p className="flex items-center justify-center gap-1.5 font-bold tracking-wide">
          <span>Crafted with love & roasts by Brother VINAY 👦👑</span>
          <span className="text-amber-400">•</span>
          <span>Happy Raksha Bandhan 🎀</span>
        </p>
      </footer>
    </div>
  );
}
