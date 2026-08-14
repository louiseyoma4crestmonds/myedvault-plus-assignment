// import { UserDataProps } from "../../services/dataTypeDefinition.type";
import { SubNavItemInterface } from "@/sharedComponents/TypeDefinition/ObjectTypes";

export type SidebarItem = {
  label: string;
  href: string;
  icon: string;
};
export type NavigationProp = {
  setOpen: (arg: boolean) => void;
  setNavMenuItem: (arg: string[]) => void;
  setCurrentTab: (arg: string) => void;
  currentTab: string;
  pageTitle: string;
  isMobile: boolean;
  displaySubNav: boolean;
  setDisplaySubNav: (arg: boolean) => void;
  subNavItems: SubNavItemInterface[];
};
