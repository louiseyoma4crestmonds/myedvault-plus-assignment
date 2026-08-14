export type ModeVariant = "Edit" | "New";

export type CreateObjectiveProp = {
  mode: string;
  taskTitle: string;
  setTaskTitle: (arg: string) => void;
  taskPosition: string;
  // setTaskPosition: (arg: string) => void;
  // taskDuration: string;
  // setTaskDuration: (arg: string) => void;
  updateDiscardChanges?: (arg: string | number) => void;

  titleIsEmpty?: boolean;
  //  positionIsEmpty?: boolean;
  // durationIsEmpty?: boolean;
  titleError?: string;
  //  positionError?: string;
  taskLength?: number;
};
