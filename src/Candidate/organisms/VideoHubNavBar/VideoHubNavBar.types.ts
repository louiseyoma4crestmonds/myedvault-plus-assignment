export type VideoHubNavBarProps = {
  navBarItems: string[];
  activeItem: string;
  passActiveItemToParent: (activeItem: string) => void;
};
