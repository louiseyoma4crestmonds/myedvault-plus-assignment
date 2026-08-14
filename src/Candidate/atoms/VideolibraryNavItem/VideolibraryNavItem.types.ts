import { Dispatch, SetStateAction } from "react";

export type VideolibraryNavItemProps = {
  id: string;
  title: string;
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
  setDiv: (arg: string) => void;
  // setCurrentId: (arg: string) => void
};
