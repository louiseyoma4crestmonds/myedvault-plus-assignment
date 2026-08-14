import { createContext, useContext } from "react";

export interface Menu {
  navMenuItem: string[];
  setNavMenuItem: (arg: string[]) => void;
  setCurrentTab: (arg: string) => void;
  currentTab: string;
  setSelectedUserDetails?: (arg: {}) => void;
  selectedUserDetail?: {};
}

export interface UserInterfaceCourseLibrary {
  email: string;
  name: string;
  tenant_id: number;
  tenent: string;
  userToken: string;
  isMobile: boolean;
  breadCrumbs: string[];
  setBreadCrumb: (arg: string[]) => void;
}
export interface UserInterface {
  name: string;
  tenant_id: number;
  tenent: string;
  userToken: string;
  isMobile: boolean;
  breadCrumbs: string[];
  setBreadCrumb: (arg: string[]) => void;
}

export interface UserdetailInterface {
  UserDetail: UserInterface;
  setUserDetails: (arg: UserInterface) => void;
}

export const MenuBarContext = createContext<Menu | undefined>(undefined);
export const UserDetailContext = createContext<UserInterface | undefined>(
  undefined
);

export function useMenuContext() {
  const menuItems = useContext(MenuBarContext);
  if (menuItems === undefined) {
    throw new Error("Menu Item must me initialized");
  }
  return menuItems;
}

export function useUserDetailContext() {
  const userdetail = useContext(UserDetailContext);
  if (userdetail === undefined) {
    throw new Error("User detail must me initialized");
  }
  return userdetail;
}
