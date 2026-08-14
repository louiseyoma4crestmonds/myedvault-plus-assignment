export type FilterProps = {
  id?: string;
  active: boolean;
  token: string;
  filterChoicesList: (choices: any) => void;
  submittedFilterParams: (state: boolean) => void;
  setVisibility: (visibility: boolean) => void;
};
