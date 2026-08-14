import dynamic from "next/dynamic";

import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Button from "@/admin/atoms/Button";
import "react-quill/dist/quill.snow.css";

import styles from "./CourseNoteFrame.module.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

type CourseNoteFrameProps = {
  setNoteTitle: (arg: string) => void;
  setNoteBody: (arg: string) => void;
  noteTitle: string;
  noteBody: string;
  noteErrMsg: string;
  addNote: () => void;
  setDisplayNote: (arg: boolean) => void;
  noteMode: string;
  editNote: any;
};

function CourseNoteFrame(props: CourseNoteFrameProps): JSX.Element {
  const {
    setNoteTitle,
    setNoteBody,
    noteTitle,
    noteBody,
    noteErrMsg,
    addNote,
    setDisplayNote,
    noteMode,
    editNote,
  } = props;

  // const [title, setTitle] = useState("");
  // const [titleIsEmpty] = useState(false);
  // const [titleError] = useState("");
  // const [content, setContent] = useState("");

  return (
    <div className={styles.frame}>
      <span className={styles.botton1}>New note</span>

      <div className="mt-4 w-full flex flex-col gap-y-4">
        <CrestAgileInput
          variant="text"
          height="medium"
          width="full"
          getInputedValue={setNoteTitle}
          value={noteTitle}
          label="Title"
          required
          // isEmpty={titleIsEmpty}
          placeholder="Enter Note title"
          //   actionCallBack={enableButtonState}
          id="courseTitleid"
          //   textLimit={60}
          errMsg={noteErrMsg}
        />

        <div className="w-full phone:w-full">
          <div className="font-semibold text-[#262626] text-base">
            Content{" "}
            <span className="text-[#ff352d] text-base font-medium">*</span>
          </div>

          <ReactQuill
            theme="snow"
            className="custom-editor"
            value={noteBody}
            onChange={setNoteBody}
            id="courseDescriptionId"
          />
        </div>

        <div className="w-full flex justify-end gap-x-6">
          <Button
            variant="secondaryBlack500"
            onClick={() => {
              setDisplayNote(false);
            }}
            id="CandidateCancelNoteBtn"
          >
            Cancel
          </Button>
          <Button
            variant="saasPrimaryBlue"
            onClick={() => {
              if (noteMode === "edit") {
                //  console.log("BBBBBBBB")
                editNote(noteTitle, noteBody);
              } else {
                addNote();
              }
            }}
            id="CandidateSaveNoteBtn"
          >
            {noteMode === "edit" ? "Save changes" : "Save note"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CourseNoteFrame;
