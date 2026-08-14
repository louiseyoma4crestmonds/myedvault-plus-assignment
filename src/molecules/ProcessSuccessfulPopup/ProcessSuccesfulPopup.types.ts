export type Variant = "receipt" | "continue";

export type ProcessSuccessfulProps = {
  closePopup: () => void;
  children: React.ReactNode;
  buttonFunction?: Variant;
  closeModal?: () => void;
  setCloseReceipt?: (arg: boolean) => void;
};
