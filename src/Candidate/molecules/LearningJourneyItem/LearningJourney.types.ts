export type LearningJourneyItemProps = {
  itemNumber: number;
  title: string;
  href?: string;
  children?: React.ReactNode;
  gotoLearningPage: (
    title?: string,
    currentScore?: string,
    crestCoin?: string,
    badge?: string,
    totalScore?: string
  ) => void;
  status: string;
  token: string;
  userGroup: string;
  score: string;
  star: string;
  id: string;
  learningObjectId: string;
  journey: string;
  objectiveIndex: number;
};
