export type NavBarProps = {
  navBarItems: string[];
  activeItem: string;
  pageUrl: string;
  passActiveItemToParent: (activeItem: string) => void;
};
