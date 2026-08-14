export type FileType = "video" | "audio" | "image" | "videoAndPdf" | "";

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
  fileSize: string;
  progress: number;
  timeLeft: any;
  deleteUploadFile: (deleteStatus: boolean) => void;
  uploadedFileName?: string;
  // setUploadedFileName?:(arg:string)=>void;
  totalToUpload: any;
  alreadyUploaded: any;
  required?: boolean;
  uploadedFileSize: (fileSize: any) => void;
  maximumFileSize?: string;
};
