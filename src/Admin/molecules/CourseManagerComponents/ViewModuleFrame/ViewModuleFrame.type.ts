import { QuestionArray } from "../AddQuestions/AddQuestions.type";

export type ViewModuleFrameProp = {
  index: number;
  // moduleInstance:ModuleObjectType
  moduleInstance: any;
  removeSelectedModule?: (arg: number) => void;
  mode: string;
  quiz?: any;
  content?: any;
  quizQuestions?: any;
  currentModuleQuestions: QuestionArray[];
  setCurrentModuleQuestions: (arg: QuestionArray[]) => void;
  setQuizQuestions?: any;
  userDetails: any;
  refreshContent?: () => void;
  taskDetail?: any;
  isMobile?: boolean;
  setShowDiscardChanges?: (arg: boolean) => void;
  moduleFiles?: any;
};
