export type DeleteMessageConfirmationProps = {
  id: string;
  closeModal: () => void;
  onDeleteCallback: (id: string) => void;
};
