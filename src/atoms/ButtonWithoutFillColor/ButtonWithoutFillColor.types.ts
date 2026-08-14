export type ButtonWithoutFillColorProps = {
  label: string;
  href?: string;
  className?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  onClick?: (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>
  ) => void;
  dataCy?: string;
  disabled?: boolean;
};
