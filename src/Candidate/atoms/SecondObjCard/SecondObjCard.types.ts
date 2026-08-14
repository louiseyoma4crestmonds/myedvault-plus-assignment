export type SecondObjCardProps = {
  title: string;
  timeForQuiz?: string;
  status?: string;
  score: string;
  attempt: string;
  clickObjectiveCallBack: (arg: string, arg2: number, arg3: any) => void;
  blinkState2: boolean;
  objectiveId: number;
  objectives: any;
  isMobile?: boolean;
  buttonIndex: number;
  courseStarted: number;
};
