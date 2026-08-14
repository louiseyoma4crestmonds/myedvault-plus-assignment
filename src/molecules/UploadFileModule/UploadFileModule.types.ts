export interface UploadFieldModuleProps {
  containerClassName?: string;
  titleClassName?: string;
  uploadAreaClassName?: string;
  uploadBoxClassName?: string;
  maxFileSizeClassName?: string;
  browseButtonClassName?: string;

  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
  iconAlt: string;

  mainText: React.ReactNode;
  subText: React.ReactNode;
  fileTypesText: React.ReactNode;
  maxFileSizeText: React.ReactNode;

  onFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  accept?: string;

  handleBrowseClick?: () => void;

  ButtonComponent: React.ComponentType<{
    imageSrc: string;
    imageAlt: string;
    label: string;
    className?: string;
  }>;
}
