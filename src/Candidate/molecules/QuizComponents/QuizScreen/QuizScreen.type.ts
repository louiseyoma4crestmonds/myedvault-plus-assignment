type QuestionType = {
  category: string;
  correct_option: string;
  option_1: string;
  option_2: string;
  option_3: string;
  option_4: string;
  option_is_boolean: boolean;
  question: string;
};
export type QuizScreenType = {
  questiondata: QuestionType[];
  duration: number;
  getResultsValue: (
    quizScore: string | number,
    correct: string | number,
    wrong: string | number
  ) => void;
  userLearningObjectiveId: number;
  coinReward: number;
  currentScore: number;
  currentStatus: string;
  closeQuiz: () => void;
  userTotalScore: number;
  // setTotalScore: (arg: string) => void;
  mainPassMark: number;
  gameOver: boolean;
  setGameOver: (arg: boolean) => void;
  getTotalScore: () => void;
  getTotalBadge: () => void;
  getTotalCoin: () => void;
  getUserPosition: () => void;
  objectiveState: string;
  numberAttempt: number;
  setShowRetry: (arg: boolean) => void;
  learningJourney: string;
};
