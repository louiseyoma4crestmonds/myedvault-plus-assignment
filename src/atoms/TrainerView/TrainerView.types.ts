import { MouseEventHandler } from "react";

export interface TrainerViewProps {
  label: string;
  align?: "left" | "center" | "right";
  hoverable?: boolean;
  onClick?: MouseEventHandler<HTMLDivElement>;
  className?: string;
  dataCy?: string;
  href: string;
}
