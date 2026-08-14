export type ItemProps = {
  href?: string;
  children: React.ReactNode;
  title: string;
  gotoLearningPage: (journey?: string) => void;
  status: string;
  crestCoin: string;
  userGroup: string;
  score: string;
  star: string;
  id: string;
  learningObjectId: string;
  journey: string;
  objectiveIndex?: number;
};
