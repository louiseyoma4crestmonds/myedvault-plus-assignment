export type FileType = "video" | "audio" | "image" | "videoAndPdf" | "";
type EditType = "New" | "Edit";

export type FileUploadProps = {
  id?: string;
  type: FileType;
  jpg?: boolean;
  png?: boolean;
  mp4?: boolean;
  mkv?: boolean;
  webp?: boolean;
  pdf?: boolean;
  uploading: boolean;
  fileUploadSuccess?: undefined | true | false;
  uploadFile: (file: any) => void;
  fileUploaded?: any;
  fileSize: string;
  progress: number;
  timeLeft: any;
  deleteUploadFile: (deleteStatus: boolean) => void;
  uploadedFileName?: string;
  totalToUpload: any;
  alreadyUploaded: any;
  required?: boolean;
  uploadedFileSize: (fileSize: any) => void;
  maximumFileSize?: string;
  updateDiscardChanges?: (arg: string | number) => void;
  mode?: EditType;
  // setUploadedFileName?: (arg: string) => void;

  // uploadingArray: boolean[];
  // videoUploadTimeLeftArray: number[];
  // videoAlreadyUploadedArray: number[];
  // videoProgressArray: number[];
  // setVideoFileSizeArray: (arg: string[]) => void;
  // uploadedFileNameArray: string[];
  // setUploadedFileNameArray?: (arg: string[]) => void;

  moduleLength: number;
};
