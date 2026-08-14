export type FileType = "video" | "audio" | "image" | "pdf" | "videoAndPdf" | "";

export type FileUploadProps = {
  type: FileType;
  jpg?: boolean;
  png?: boolean;
  mp4?: boolean;
  mkv?: boolean;
  webp?: boolean;
  fileUploadSuccess?: undefined | true | false;
  uploadFile: (file: any) => void;
  deleteUploadFile: (deleteStatus: boolean) => void;
  uploadedFileName?: any;
  maximumFileSize?: string;
  taskIdUpload?: string;
  taskIdReplace?: string;
};
export type ModeVariant = "Edit" | "New";
export type FileUploadCourseLibraryProps = {
  mode: ModeVariant;
  type: FileType;
  jpg?: boolean;
  png?: boolean;
  mp4?: boolean;
  mkv?: boolean;
  webp?: boolean;
  fileUploadSuccess?: undefined | true | false;
  uploadFile: (file: any) => void;
  deleteUploadFile: (deleteStatus: boolean) => void;
  uploadedFileName?: any;
  maximumFileSize?: string;
  taskIdUpload?: string;
  taskIdReplace?: string;
  updateDiscardChanges?: (arg: string | number) => void;
  uploading: boolean;
  progress: number;
  timeLeft: number;

  videoAlreadyUploaded: number;
  setImage?: any;
  viewImage?: () => void;
};
