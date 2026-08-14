export type AssignmentFormProps = {
  onSave: () => void;
  onShowLeaveAssignmentModal: () => void;
  onSaveAndContinue?: () => void;

  initialData?: {
    id: number;
    course: string;
    title: string;
    description: string;
    deadline_date: string;
    upload_file?: {
      url: string;
      name: string;
      size: string;
      size_display: string;
      type: string;
      origin: string;
      uploaded_at: string;
    };
  };
};
