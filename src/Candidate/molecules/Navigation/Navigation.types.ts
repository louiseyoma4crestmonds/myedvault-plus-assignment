import { UserDataProps } from "src/services/dataTypeDefinition.type";

export type SidebarItem = {
  label: string;
  href: string;
  icon: string;
};
export type NavigationProp = {
  timerLoaded?: boolean;
  userData: UserDataProps[];
  displayAchievementNotification?: boolean;
  setOpen?: (arg: boolean) => void;
};
