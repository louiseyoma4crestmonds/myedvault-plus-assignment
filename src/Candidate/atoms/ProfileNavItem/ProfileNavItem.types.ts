import { Dispatch, SetStateAction } from "react";

export type ProfileNavItemProps = {
  id: string;
  title: string;
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
};
