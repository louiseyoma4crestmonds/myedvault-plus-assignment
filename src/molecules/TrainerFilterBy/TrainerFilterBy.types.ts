export interface LearnerFilterByProps {
  onClose: () => void;
  onFileTypeChange: (fileType: string) => void;
  activeFileType?: string;
}

export type FileType = "all" | "pdf" | "doc" | "url" | "jpg" | "ppt" | "xls";

export interface FileTypeOption {
  value: FileType;
  label: string;
}
