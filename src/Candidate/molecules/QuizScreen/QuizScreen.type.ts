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
  currentScore: number;
  currentStatus: string;
  closeQuiz: () => void;
  userTotalScore: number;
  mainPassMark: number;
  gameOver: boolean;
  setGameOver: (arg: boolean) => void;
  numberAttempt: number;
  setShowRetry: (arg: boolean) => void;
  currentIsModule: boolean;
  userMainId: number;
  userMainToken: string;
  currentTask: any;

  lastObjective: boolean;
  nextTask: any;
  nextIsModule: boolean;
  lastCourse: boolean;
  currentCourse: any;
  isLastModule: boolean;
};
