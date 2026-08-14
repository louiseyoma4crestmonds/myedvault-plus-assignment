export type LearningPageProps = {
  children: React.ReactNode;
  userNotes: any;
  title: string;
  nextTitle: string;
  backToQuiz: () => void;
  startQuiz: () => void;
  currentTaskId: string;
  hasQuiz: boolean;
  revise?: boolean;
  lastObjective: boolean;
};
