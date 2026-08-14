import { Dispatch, SetStateAction } from "react";

export type VidHistoryNavItemProps = {
  id: string;
  title: string;
  activeTab: string;
  videoCountInProgress?: any;
  setActiveTab: Dispatch<SetStateAction<string>>;
  setStatus: (arg: string) => void;
  statusNeeded: string;
  // count: () => void
};
