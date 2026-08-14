export type DropdownProps = {
  image: any;
  dropdownContainer: string;
  Options: string[];
  selectedOption: string | null | undefined;
  width: any;
  height: any;
  setSelectedOption: ((arg: string | null) => void) | undefined;
  defaultValue?: string;
  placeholder?: string;
  dropdownContent?: string;
  prefixLabel?: string;
  type?: string;
  searchTerm?: string; // Optional search term
  // setSearchTerm?: (value: string) => void; // Optional state setter for search term
  handleSearch?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
