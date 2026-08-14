import { UserInterface } from "@/admin/Contexts/context";
import { QuestionArray } from "../CourseManagerComponents/AddQuestions/AddQuestions.type";

export type AddQuestionModalProp = {
  // mode: ModeVariant;
  // closePopModal?: () => void;
  questionNumber: number;
  setQuestionNumber: (arg: number) => void;
  allQuestions: QuestionArray[];
  setAllQuestions: (arg: QuestionArray[]) => void;
  setDisplayQuestionModal: (arg: boolean) => void;
  currentModuleQuestions: any;
  setCurrentModuleQuestions: (arg: any) => void;
  editMode: boolean;
  editIndex: number;
  quizQuestions?: any;
  taskIsWithModule?: boolean;
  setQuizQuestions: any;
  userDetails: UserInterface;
  moduleInstance?: any;
  quizPassMark?: string;
  quizDuration?: string;
  updateEnableSave?: () => boolean;
};
