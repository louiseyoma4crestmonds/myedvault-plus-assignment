import { ReactNode } from "react";

export interface AssignmentItemProps {
  label: string | ReactNode;
  hoverable?: boolean;
  href?: string;
  iconSrc?: string;
  align?: "start" | "center" | "end";
  mobileAlign?: "start" | "center" | "end";
  dataCy?: string;
  className?: string;
  padding?: string;
  mobileActive?: boolean;
}
