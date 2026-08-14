export type ToggleOption = {
  key: string;
  label: string;
};

export type CommentFeedbackToggleProps = {
  options: [ToggleOption, ToggleOption];
  defaultActive?: string;
  onToggle?: (active: string) => void;
};
