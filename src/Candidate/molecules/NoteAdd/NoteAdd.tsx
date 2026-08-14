import { useRef, useState } from "react";
import { useOnClickOutside } from "usehooks-ts";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import Button from "src/Candidate/atoms/Button";
import CloseButton from "src/Candidate/atoms/CloseButton";
import styles from "./NoteAdd.module.css";
import { AddNoteProp } from "./NoteAdd.types";

function NoteAdd(props: AddNoteProp) {
  const {
    closeModal,
    showLoading,
    currentTitle,
    currentNote,
    setCurrentTitle,
    setCurrentNote,
    addNote,
    noteErrMsg,
    noteAction,
    viewNoteTitle,
    viewNoteBody,
    editNote,
  } = props;

  const [title, setTitle] = useState(viewNoteTitle);
  const [note, setNote] = useState(viewNoteBody);

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    closeModal();
  });

  const [disableBtn, setDisableBtn] = useState(true);

  const initialTitle = viewNoteTitle;
  const initialNote = viewNoteBody;

  const checkUpdate = (title1: string, note1: string) => {
    setDisableBtn(initialTitle === title1 && initialNote === note1);
  };

  const editUerNote = () => {
    if (title === "") {
      setTitle(viewNoteTitle);
    }
    if (note === "") {
      setNote(viewNoteBody);
    }
    editNote(title, note);
  };

  return (
    <div className={styles.frame} ref={outerFrame}>
      {showLoading && (
        <div className="w-full h-full left-0 z-50 absolute flex justify-center items-center">
          <LoadingSpinner />
        </div>
      )}

      <div className={styles.titleBar}>
        <div className={styles.noteTitle}>
          {" "}
          {noteAction === "newNote" ? "New Note" : "View Note"}{" "}
        </div>
        <div>
          <CloseButton onclick={closeModal} />
        </div>
      </div>
      <hr />
      <div className=" mt-2 px-4 phone:px-0 phone:mt-1 ">
        <input
          type="text"
          placeholder="Note title"
          className={styles.titlePane}
          onChange={({ target }) => {
            setCurrentTitle(target.value);
            setTitle(target.value);
            if (noteAction !== "newNote") {
              checkUpdate(target.value, note);
            }
          }}
          defaultValue={viewNoteTitle}
        />
      </div>

      <div className={styles.textAreaFrame}>
        <textarea
          className={styles.textarea}
          placeholder="Type something here..."
          onChange={({ target }) => {
            setCurrentNote(target.value);
            setNote(target.value);
            if (noteAction !== "newNote") {
              checkUpdate(title, target.value);
            }
          }}
          defaultValue={viewNoteBody}
        />
      </div>
      <hr />
      <div className={styles.buttonArea}>
        <div className={styles.errorPop}>{noteErrMsg}</div>
        <div>
          {noteAction === "newNote" ? (
            <div className="w-full ">
              <div className="w-full flex justify-end">
                <Button
                  variant="primaryPrimaryTwo500"
                  onClick={() => {
                    addNote(currentTitle, currentNote);
                  }}
                >
                  <span className="w-full text-center">Save note</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className={styles.buttonFrame}>
              {/* <div className={styles.buttonFrame2}>
                <Button variant="secondaryNotes3" onClick={() => {}}>
                  <p className="px-1"> Go to Lesson </p>
                </Button>
              </div> */}
              <div className={styles.buttonFrame2}>
                <Button
                  variant="primaryPrimaryTwo500"
                  disabled={disableBtn}
                  onClick={() => {
                    editUerNote();
                  }}
                >
                  <p className="px-6 phone:px-4"> Save note </p>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default NoteAdd;
