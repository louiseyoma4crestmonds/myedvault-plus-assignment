export interface LearnerFilterByProps {
  onClose: () => void;
  onStatusChange?: (status: string) => void;
  activeStatus?: string;
}
