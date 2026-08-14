export type QuestionArray = {
  id: number;
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  option_is_boolean: boolean;
  correct_option: string;
};
export type QuestionArray2 = {
  id: number;
  question: string;
  option_1: string;
  option_2: string;
  option_3: string;
  option_4: string;
  option_is_boolean: boolean;
  correct_option: string;
};
export type QuestionObjectType = {};

export interface QuestionType {
  [key: number]: string;
}
export type MultiChoiceType = {
  [multiChoice: number]: boolean;
};

export type OptionType = {
  [key: number]: string | boolean | null | undefined;
};

export type AnswersType = {
  [answers: number]: string | boolean;
};

export type AddQuestionProps = {
  // mode: ModeVariant;
  questionNumber: number;
  setQuestionNumber: (arg: number) => void;
  allQuestions: QuestionArray[];
  setAllQuestions: (arg: QuestionArray[]) => void;
  setDisplayQuestionModal: (arg: boolean) => void;
  // currentModuleQuestions:QuestionArray[];
  // setCurrentModuleQuestions:(arg:QuestionArray[])=>void;
  currentModuleQuestions: any[];
  setCurrentModuleQuestions: (arg: QuestionArray[]) => void;
  editMode: boolean;
  editIndex: number;
  quizQuestions?: any;
  taskIsWithModule?: boolean;
  setQuizQuestions?: (arg: any) => void;
  userDetails: any;
};
