export type LearningIntroType = {
  title: string;
  currentScore: number;
  crestEarned: number;
  star: string;
  id: string;
  learningObjectId: string;
  journey: string;
  contentType: string;
  nextContentType: string;
  nextTitle: string;
  contentState: number;
  contentBody: string;
  objectiveIndex: number;
  getLearningQuiz: () => void;
  quizTitle: string;
  showRetry: boolean;
  setShowRetry: (arg: boolean) => void;
};
