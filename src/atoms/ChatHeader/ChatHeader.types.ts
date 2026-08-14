export type ChatHeaderProps = {
  title: string;
  className?: string;
  titleClassName?: string;
  showBackIcon?: boolean;
  onBackClick?: () => void;
  showCloseIcon?: boolean;
  onCloseClick?: () => void;
  closeIconClassName?: string;
  closeIconSrc?: string;
  closeIconWidth?: number;
  closeIconHeight?: number;
};
