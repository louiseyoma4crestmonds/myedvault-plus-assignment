export type NavigationProp = {
  activeNavigationPaneItem: string;
  subNavigationPaneItems: string[];
  subNavigationPaneActiveItem: string;
  breadCrumbs: string[];
  accessToken?: string;
  children?: React.ReactNode;
  title?: string;
};
