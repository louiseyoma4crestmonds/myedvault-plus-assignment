export type NavTabsProps = {
  image1: any;
  image2: any;
  title: string;
  // desc: (arg: any) => void;
  desc: string;
  activeTab: string;
  id: string;
  isActive?: boolean;
  setActiveTab: (arg: any) => void;
  setDisplayOverviewPage: (arg: boolean) => void;
  setDisplayObjectivePage: (arg: boolean) => void;
};
