export interface QuizOption {
  text: string;
  emoji: string;
  feedback: string;
  isBrotherApproved?: boolean;
}

export interface QuizQuestion {
  id: number;
  scenario: string;
  subtitle?: string;
  options: QuizOption[];
  correctOptionIndex: number;
  brotherNote: string;
  category: 'sibling-crime' | 'bonding' | 'food' | 'rakhi-rituals' | 'brotherly-love';
}

export type ScreenState = 
  | 'envelope'      // Page 1: Sealed decorative envelope
  | 'opening'       // Envelope flap opening transition
  | 'invitation'    // Page 2: Official challenge card
  | 'quiz'          // Page 3: 10-Question Scenario Challenge
  | 'result'        // Page 4: Results (Score >= 7 or < 7)
  | 'gift-reveal';   // Page 4+: Final Grand Gift reveal

export interface QuizState {
  currentQuestionIndex: number;
  selectedOptionIndex: number | null;
  isAnswerRevealed: boolean;
  score: number;
  answers: Array<{
    questionId: number;
    selectedOption: number;
    isCorrect: boolean;
  }>;
}

export const PASSING_SCORE = 7;
export const TOTAL_QUESTIONS = 10;

// Configurable gift message
export const DEFAULT_GIFT_CONFIG = {
  sisterName: "",
  brotherName: "Vinay",
  giftTitle: "One Very Special Surprise from Brother VINAY ❤️",
  giftDetails: "A voucher for unlimited brotherly favors from Vinay, your favorite treats, zero roasts for 24 hours & an unconditional promise that Vinay will always protect and support you! 🍫✨ (Plus the official physical gift & Shagun in person! 💵🎁)",
  personalLetter: `No matter how much we fight, argue, annoy each other, or steal each other's things, you'll always be my sister and one of the most special people in my life.

This little test was just an excuse to make you smile.
Happy Raksha Bandhan from Vinay! 🥰🎀`
};
