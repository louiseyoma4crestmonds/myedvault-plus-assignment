import { UserInterface } from "@/admin/Contexts/context";
import { ModuleObjectType } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import { QuestionArray } from "../AddQuestions/AddQuestions.type";
import { ModeVariant } from "../AddTaskDetails/AddTaskDetails.type";

export type AddContentProps = {
  mode: ModeVariant;
  contentTitle: string;
  setContentTitle: (arg: string) => void;
  setContentType: (arg: string) => void;
  updateDiscardChanges?: (arg: string | number) => void;
  setShowDiscardChanges?: (arg: boolean) => void;
  contentPosition4Module: string;
  setContentPosition4Module: (arg: string) => void;
  // contentDuration4Module: string;
  setContentDuration4Module: (arg: string) => void;

  contentTitleIsEmpty?: boolean;
  contentPositionIsEmpty?: boolean;
  // contentDurationIsEmpty?: boolean;
  taskIsWithModule: boolean;

  quizDuration: string;
  quizPassMark: string;
  setQuizDuration: (arg: string) => void;
  setQuizPassMark: (arg: string) => void;
  quizDurationIsEmpty: boolean;
  quizPassMarkIsEmpty: boolean;

  setQuizAdded: (arg: boolean) => void;

  closePopModal?: () => void;
  questionNumber: number;
  setQuestionNumber: (arg: number) => void;
  allQuestions: QuestionArray[];
  setAllQuestions: (arg: QuestionArray[]) => void;
  addAnotherModuleAction?: () => void;
  moduleObject: ModuleObjectType[];
  setModuleObject: (arg: ModuleObjectType[]) => void;
  currentModuleQuestions: QuestionArray[];
  setCurrentModuleQuestions: (arg: QuestionArray[]) => void;

  taskDetail?: any;
  quizQuestions?: any;
  setQuizQuestions: (arg: []) => void;
  userDetails: UserInterface;
  // setUploadedFile?: any;
  // uploadedFile?: any;
  refreshContent?: () => void;
  quizAdded?: boolean;
  isMobile?: boolean;
  moduleFiles?: any;
  showExtraAddTask?: boolean;
  setShowExtraAddTask?: (arg: boolean) => void;
  updateEnableSave?: () => boolean;

  uploading: boolean;
  videoUploadTimeLeft: number;
  videoAlreadyUploaded: number;
  videoProgress: number;
  videoUpload: any;
  setVideoUpload: (arg: any) => void;
  setVideoFileSize: (arg: string) => void;

  uploadedFileName: string;
  setUploadedFileName?: (arg: string) => void;

  // uploadingArray: boolean[];
  // videoUploadTimeLeftArray: number[];
  // videoAlreadyUploadedArray: number[];
  // videoProgressArray: number[];
  // videoUpload: any;
  // setVideoUpload: (arg: any) => void;
  // setVideoFileSizeArray: (arg: string[]) => void;

  // uploadedFileNameArray: string[];
  // setUploadedFileNameArray?: (arg: string[]) => void;
};
