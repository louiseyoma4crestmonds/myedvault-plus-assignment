export type StatusType = "pending" | "feedback" | "approved";

export interface MobileStatusProps {
  activeStatus: StatusType;
  setActiveStatus: (status: StatusType) => void;
  className?: string;
}
