export type BannerProps = {
  children?: React.ReactNode;
  usersGroup: string;
  bannerTitle: string;
  hideSearchBox?: boolean;
  hideBackButton?: boolean;
  searchBoxPlaceholder?: string;
  searchBoxEndpointUrl?: string;
  searchActivated: (arg: boolean) => void;
  transferFoundSearchResults: (arg: any) => void;
};
