import styles from "./NoteListCard.module.css";

type NoteListCardProps = {
  noteTitle: string;
  noteBody: string;
  moduleTitle: string;
  noteId: number;
  taskId: number;
  displayDeletePopup: (arg: number) => void;
  popEditNote: (arg1: string, arg2: string, arg3: number, arg4: number) => void;
};

function NoteListCard(props: NoteListCardProps): JSX.Element {
  const {
    noteTitle,
    noteBody,
    moduleTitle,
    noteId,
    taskId,
    displayDeletePopup,
    popEditNote,
  } = props;

  return (
    <div className={styles.frame}>
      <div className={styles.titleArea}>
        <div className={styles.moduleTitle}>{moduleTitle}</div>
        <div className={styles.deleteArea}>
          <div
            className="w-6 h-6 cursor-pointer"
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
            onClick={() => {
              popEditNote(noteTitle, noteBody, taskId, noteId);
              // viewObjectiveDetails("Introduction to Product Owner");
              //    displayUpdateTaskPage(task.id);
            }}
            // id={`editTask-test${index + 1}`}
          >
            <img
              src="/icons/editQuestionButton.png"
              width={32}
              height={32}
              alt="edit question"
            />
          </div>
          <div
            className="w-6 h-6 cursor-pointer"
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
            onClick={() => {
              // setCurrentId(taskId);
              displayDeletePopup(noteId);
              // setDisplayDeleteTask(true);
            }}
            // id={`deleteTask-test${index + 1}`}
          >
            <img
              src="/icons/deleteQuestionButton.png"
              width={32}
              height={32}
              alt="delete question"
            />
          </div>
        </div>
      </div>
      <div className={styles.middleArea}> {noteTitle}</div>
      <div className={styles.bottomArea}>
        {" "}
        {<div dangerouslySetInnerHTML={{ __html: noteBody }} />}
      </div>
    </div>
  );
}
export default NoteListCard;
