export interface FileUploadPlaceholderProps {
  title: string;
  uploadIconSrc: string;
  uploadIconAlt: string;
  instruction: string;
  supportedFormats: string;
  maxFileSize: string;
  browseButtonLabel: string;
  onBrowseClick: () => void;
}
