export type SelectedFileProps = {
  type: string;
  uploading: boolean;
  showTitle: boolean;
  showCancelButton: boolean;
  required?: boolean;
  totalToUpload: any;
  alreadyUploaded: any;
  fileName: string;
  fileSize: string;
  progress: number;
  timeLeft: number;
  handleFileChange: (arg: any) => void;
  handleClick: () => void;
  handleDelete: () => void;
};
