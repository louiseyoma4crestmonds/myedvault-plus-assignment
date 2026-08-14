export interface FileTypeSortProps {
  active: string;
  onFileTypeChange: (fileType: string) => void;
}

export type FileTypeOption = {
  value: string;
  label: string;
  typeValue?: string;
};
