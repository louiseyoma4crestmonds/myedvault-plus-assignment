export type ItemLinkProps = {
  label: string;
  href: string;
  userToken?: string;
  isProfile?: boolean;
  hasDropDown?: boolean;
  isMobile?: boolean;
  // currentJourney?: string;
  subNavItems?: any;
  userGroup?: string;
  externalSite?: boolean;
  showNotification?: boolean;
  displayAchievementNotification1?: boolean;
  imageElement?: JSX.Element | null;
};
