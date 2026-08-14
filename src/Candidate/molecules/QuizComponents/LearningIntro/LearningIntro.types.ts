export type LearningIntroType = {
  title: string;
  currentScore: number;
  id: string;
  learningObjectId: string;
  journey: string;
  // contentType: string;
  // nextContentType: string;
  // nextTitle: string;
  // contentState: number;
  // contentBody: string;
  getLearningQuiz: () => void;
  quizTitle: string;
  showRetry: boolean;
  setShowRetry: (arg: boolean) => void;
};
