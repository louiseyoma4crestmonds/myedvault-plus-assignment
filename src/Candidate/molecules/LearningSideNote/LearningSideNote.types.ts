export type LearningNoteProps = {
  userNotes: any;
  currentTaskId: number;
};

export type NoteType = {
  author?: string;
  body: string;
  task_id: number;
  note_id: string;
  time: string;
  title: string;
};
