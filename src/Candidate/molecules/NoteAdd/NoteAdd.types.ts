export type AddNoteProp = {
  closeModal: () => void;
  showLoading: boolean;
  currentTitle: string;
  currentNote: string;
  setCurrentTitle: (title: string) => void;
  setCurrentNote: (note: string) => void;
  addNote: (arg1: string, arg2: string) => void;
  noteErrMsg: string;
  noteAction: string;
  viewNoteTitle: string;
  viewNoteBody: string;

  editNote: (title: string, note: string, id?: string) => void;
};
