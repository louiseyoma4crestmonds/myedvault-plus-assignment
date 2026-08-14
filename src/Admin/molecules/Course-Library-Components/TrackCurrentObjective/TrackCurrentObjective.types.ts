import { ReactNode } from "react";

export type LearningObjectiveModalProps = {
  message: ReactNode;
  title: string;
  buttonText: string;
  setShowModal: (arg: boolean) => void;
  statePop: string;
  setBlinkState: (arg: boolean) => void;
  isMobile: boolean;
  //  userLearningJourneyMain: string;
  // setBlinkState2: (arg: boolean) => void;
};
