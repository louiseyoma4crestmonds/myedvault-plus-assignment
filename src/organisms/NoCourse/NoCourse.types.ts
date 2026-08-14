import { ReactNode } from "react";

export interface NoCourseProps {
  title: string;
  description: string;
  image?: ReactNode;
  buttonLabel?: string;
  href?: string;
  onButtonClick?: () => void;
  button?: ReactNode;
}
