export type CrestAgileInputVariant =
  | "text"
  | "textarea"
  | "number"
  | "password"
  | "email"
  | "phone"
  | "date"
  | "time"
  | "select"
  | "selectBox"
  | "submit";

export type CrestAgileInputWidth = "normal" | "full" | "middle";
export type CrestAgileInputHeight = "small" | "medium" | "large";

export type CrestAgileInputProps = {
  variant?: CrestAgileInputVariant;
  width?: CrestAgileInputWidth;
  height?: CrestAgileInputHeight;
  disabled?: boolean;
  selectOptions?: any[];
  preSelection?: string;
  required?: boolean;
  label?: string;
  value?: any;
  id?: string;
  countryCode?: number;
  placeholder?: string;
  isEmpty?: boolean;
  getInputedValue: (inputedValue: any) => void;
  errMsg?: string;
  actionCallBack?: (arg: any) => void;
  readonly?: boolean;
  traceChanges?: () => void;
  textLimit?: number;
  defaultDate?: any;
  defaultTime?: Date;
  showSearch?: boolean;
  addToolTip?: boolean;
  toolTipTitle?: string;
  toolTipContent?: string;
};
