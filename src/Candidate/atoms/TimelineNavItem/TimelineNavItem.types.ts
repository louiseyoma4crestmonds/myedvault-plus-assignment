import { Dispatch, SetStateAction } from "react";

export type NavItemProps = {
  id: string;
  title: string;
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
};
