import { Dispatch, SetStateAction } from "react";

export type TimelineToggleProps = {
  isToggle: string;
  id: string;
  title: string;
  setActiveToggle: Dispatch<SetStateAction<string>>;
};
