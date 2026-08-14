import NoteListCard from "src/Candidate/atoms/CourseLibraryComponents/NoteListCard";

import styles from "./NoteList.module.css";

type NoteListProps = {
  displayNewNote: boolean;
  AllUsernote: any;
  moduleTitle: string;
  //  setCurrentId:(arg:number)=>void;
  displayDeletePopup: (value: number) => void;
  popEditNote: (arg1: string, arg2: string, arg3: number, arg4: number) => void;
};

function NoteList(props: NoteListProps): JSX.Element {
  const {
    displayNewNote,
    AllUsernote,
    moduleTitle,
    //  setCurrentId,
    displayDeletePopup,
    popEditNote,
  } = props;

  console.log("TESTING USER NOTE....", moduleTitle, displayNewNote);

  return (
    <div className={styles.frame}>
      <div className={styles.noteListFrame}>
        {AllUsernote.length > 0 &&
          AllUsernote.map(
            (userNote: {
              note_id: number;
              task_id: number;
              title: string;
              body: string;
            }) => (
              <NoteListCard
                noteTitle={userNote.title}
                noteBody={userNote.body}
                moduleTitle={moduleTitle}
                noteId={userNote.note_id}
                taskId={userNote.task_id}
                displayDeletePopup={displayDeletePopup}
                popEditNote={popEditNote}
              />
            )
          )}
      </div>
    </div>
  );
}

export default NoteList;
