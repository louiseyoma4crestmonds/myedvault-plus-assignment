export type TrailerProps = {
  id?: number | null;
  isStarterPack: boolean;
  pageRoute: string;
  possibleRoutes: object[];
  retrieveSearchTerm?: (searchTerm: string) => void;
};
