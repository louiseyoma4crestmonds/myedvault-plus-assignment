export interface CommentFormProps {
  learnerName?: string;
  trainerFirstName?: string;
  trainerLastName?: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onCancel: () => void;
  onSubmit: () => void;
  disabled?: boolean;
  error?: string | null;
  className?: string;
}
