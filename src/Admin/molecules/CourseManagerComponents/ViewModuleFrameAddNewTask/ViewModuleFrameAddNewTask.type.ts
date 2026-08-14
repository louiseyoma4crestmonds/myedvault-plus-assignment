export type ViewModuleFrameAddNewTaskProp = {
  index: number;
  moduleInstance: any;
  userDetails: any;
  setAddMoreModule: (arg: boolean) => void;
  refreshContent?: () => void;
  isMobile?: boolean;
  moduleNumber: number;
  // uploadFile:(arg:any)=>void;
  // uploadedFileName:any
};
