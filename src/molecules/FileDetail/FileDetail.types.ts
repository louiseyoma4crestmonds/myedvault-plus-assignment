export interface FileDetailProps {
  fileName?: string;
  fileSize?: string;
  fileType?: string;
  fileUrl?: string;
  submissionId?: number;
  assignmentId?: number | string;
  buttonIconSrc?: string;
  buttonIconAlt?: string;
  buttonIconWidth?: number;
  buttonIconHeight?: number;
  buttonLabel?: string;
  onButtonClick?: () => void;
  secondaryButtonIconSrc?: string;
  secondaryButtonIconAlt?: string;
  secondaryButtonIconWidth?: number;
  secondaryButtonIconHeight?: number;
  secondaryButtonLabel?: string;
  secondaryButtonClassName?: string;
  onSecondaryButtonClick?: () => void;
  isNew?: boolean;
  dataCy?: string;
}
