export interface SearchFieldProps {
  showButton?: boolean;
  iconSrc: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  inputWrapperClassName?: string;
  containerClassName?: string;
}
