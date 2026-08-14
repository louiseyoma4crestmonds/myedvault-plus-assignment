export type SearchBoxProps = {
  id?: string;
  placeholder: string;
  retrieveSearchTerm: (searchTerm: string) => void;
};
