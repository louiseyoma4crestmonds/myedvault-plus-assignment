import { TextareaHTMLAttributes } from "react";

export interface TextareaWithLabelProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> {
  label: React.ReactNode;
  placeholder?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  className?: string;
  textareaClassName?: string;
  showOptionalLabel?: boolean;
  required?: boolean;
  rows?: number;
}
