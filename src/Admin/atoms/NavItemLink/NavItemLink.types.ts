export type ItemLinkProps = {
  label: string;
  href?: string;
  userToken?: string;
  setNavMenuItem: (arg: string[]) => void;
  setCurrentTab: (arg: string) => void;
  isActive: boolean;
  activateTab: (arg: string) => void;
  page?: string;
  displayJourneyCallBack: (arg: boolean) => void;
  isMobile: boolean;
  // icon?: React.FC<unknown>;
  // isProfile?: boolean;
  // hasDropDown?: boolean;
  // isMobile?: boolean;
  // userGroup?: string;
};
