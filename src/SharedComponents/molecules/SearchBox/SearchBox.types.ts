export type SearchBoxProps = {
  id?: string;
  placeholder: string;
  searchEndpointUrl: string;
  searchActivated: (arg: boolean) => void;
  retrieveSearchTerm?: (searchTerm: string) => void;
  setFoundSearchResults: (arg: any) => void;
};
