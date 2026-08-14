export interface FieldModuleProps {
  id?: string;
  type?: string;
  placeholder: string;
  className: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  isTextarea?: boolean;
  rows?: number;
  maxLength?: number;
}
