export type ButtonedNavProps = {
  id?: string;
  horizontalScrollTarget?: any;
  buttonSize?: any;
  selectOptions: any[];
  getSelectedButton: (selectedButton: any) => void;
};
