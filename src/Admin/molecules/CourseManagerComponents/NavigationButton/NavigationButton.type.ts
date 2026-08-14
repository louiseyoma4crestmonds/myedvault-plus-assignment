export type NavigationButtonProps = {
  title: string;
  objectiveType: string;
  color: boolean;
  index: number;
  setJourneySelected: (arg: string) => void;
  selectedObjectiveCallBack: (arg: string, arg2: string) => void;
  resetFocus: (arg: number, journey: any) => void;
  availableJourneyTitle: any;
};
