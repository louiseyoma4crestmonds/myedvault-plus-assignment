import Image from "next/image";
import { useSession } from "next-auth/react";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Button from "src/Candidate/atoms/Button";
import NoteDeletionModal from "src/Candidate/atoms/NoteDeletionModal";
import { getUserNote } from "src/pages/api/user-objectives";
import { appURL } from "src/services/connection";
import LoadingSpinner from "../../atoms/LoadingSpinner";
import { LearningNoteProps, NoteType } from "./LearningSideNote.types";
import styles from "./LearningSideNote.module.css";

function LearningSideNote(props: LearningNoteProps): JSX.Element {
  const { data: session } = useSession();
  const { userNotes, currentTaskId } = props;

  const [notes, setNotes] = useState<NoteType[]>(userNotes);

  const [displayNote, setDisplayNote] = useState(true);
  const [showObjectiveNotes, setShowObjectiveNotes] = useState(false);
  const [width, setWidth] = useState<number>(0);
  const [editingNote, setEditingNote] = useState<NoteType | null>(null);

  const [errorMessage, setNoteErrorMsg] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [mainTitle, setMainTitle] = useState("");
  const [mainMessage, setMainMessage] = useState("");
  const [noteToDelete, setNoteToDelete] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const filteredNotesPerPage = 2;

  const indexOfLastNote = currentPage * filteredNotesPerPage;
  const indexOfFirstNote = indexOfLastNote - filteredNotesPerPage;

  // FUNCTION TO GET THE LENGTH OF THE FILTEREDNOTES BY OBJ_ID

  const objectiveNotesLength = notes.filter(
    (note) => note.task_id === currentTaskId
  ).length;

  const handlePageChange = (direction: "prev" | "next") => {
    if (direction === "prev" && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    } else if (direction === "next" && indexOfLastNote < objectiveNotesLength) {
      setCurrentPage(currentPage + 1);
    }
  };

  const isLeftArrowVisible = currentPage > 1;
  const isRightArrowVisible = indexOfLastNote < objectiveNotesLength;

  // const switchPane = (arg: boolean) => {
  //   setDisplayNote(arg);
  //   setShowObjectiveNotes(arg);
  // };

  const getUserNotes = () => {
    getUserNote(
      session?.user.user.token.token.email,
      session?.user.user.token.token.userToken
    ).then((userNoteResponse) => {
      setNotes(userNoteResponse.data.data);
    });
  };

  const closeLoadingModel = () => {
    setNoteErrorMsg("");
  };

  const editNote = (currentId: string, note: string, title: string) => {
    setNoteErrorMsg("");
    if (note === "") {
      setNoteErrorMsg("Please enter note content");
    } else {
      setShowLoading(true);
      const updataData = {
        note_body: note,
        note_title: title,
        task_id_needed: currentTaskId,
      };
      fetch(`${appURL}/user-objective/note/${currentId}/edit`, {
        method: "POST",
        headers: {
          Authorization: `Token ${session?.user.user.token.token.userToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updataData),
      })
        .then((res) => {
          if (res.ok) {
            // setNotes(updatedNotes);
            getUserNotes();
            setShowLoading(false);
            setMainMessage("");
            setMainTitle("");
          }
        })
        .catch(() => {
          setShowLoading(false);
        });
    }
  };

  const deleteNotes = (id: string) => {
    setShowLoading(true);
    fetch(`${appURL}/user-objective/note/${id}/delete`, {
      method: "POST",
      headers: {
        Authorization: `Token ${session?.user.user.token.token.userToken}`,
      },
    })
      .then((res) => {
        if (res.ok) {
          const updatedNotes = notes.filter((note) => note.note_id !== id);
          setNotes(updatedNotes);
          getUserNotes();
          setShowModal(false);
          setMainMessage("");
          setMainTitle("");
          setShowLoading(false);
        }
      })
      .catch((err) => err);
  };

  const addNote = (title: string, note: string) => {
    setNoteErrorMsg("");
    if (title === "") {
      setNoteErrorMsg("Please enter note title");
    } else if (note === "") {
      setNoteErrorMsg("Please enter note content");
    } else {
      setShowLoading(true);
      const request = {
        email: session?.user.user.token.token.email,
        note_body: note,
        note_title: title,
        task_id: currentTaskId,
      };
      //   console.log("checking note details", request);
      axios
        .post(`${appURL}/user-objective/note/add`, request, {
          headers: {
            Authorization: `Token ${session?.user.user.token.token.userToken}`,
          },
        })
        .then(() => {
          getUserNotes();
          setShowLoading(false);
          setMainMessage("");
          setMainTitle("");
        })
        .catch(() => {
          setShowLoading(false);
        });
    }
  };

  const handleEditClick = (note: any) => {
    setEditingNote(note); // Set the note being edited
    setDisplayNote(false);
    setShowObjectiveNotes(false);

    //   console.log("note", note);
  };

  const handleOpenModal = (noteId: any) => {
    setNoteToDelete(noteId);
    setShowModal(true);

    //  console.log("noteId", noteId);
  };

  function handleWindowSizeChange() {
    setWidth(window.innerWidth);
  }

  useEffect(() => {
    setWidth(window.innerWidth);
    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  const isMobile = width <= 768;

  return (
    <div className={styles.noteFrame}>
      <div className="w-full h-full flex justify-center ">
        <div className="w-full h-full ">
          {showLoading && (
            <div className="w-full h-full left-0 z-50 flex absolute justify-center items-center">
              <LoadingSpinner />
            </div>
          )}
          {errorMessage !== "" ? (
            <div
              className="w-full h-full left-0 z-50 flex absolute justify-center items-center"
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
              onClick={closeLoadingModel}
            >
              <div className="w-5/6 h-32 bg-crest-white rounded-md drop-shadow-md">
                <div className=" text-crest-red font-bold text-xl flex justify-center mt-3">
                  Error
                </div>
                <div className="flex justify-center p-2 text-xl">
                  {errorMessage}
                </div>
              </div>
            </div>
          ) : null}

          {showModal && (
            <NoteDeletionModal
              setShowModal={setShowModal}
              onDelete={deleteNotes}
              noteToDelete={noteToDelete}
            />
          )}

          <div
          // className={`${objectiveNotesLength === 0 ? "phone:hidden" : null}`}
          >
            <div className={styles.titleBar}>
              {showObjectiveNotes && objectiveNotesLength !== 0 ? (
                <div className="flex justify-between w-full items-center py-1.5 ">
                  <div className="flex gap-1">
                    <p className="text-crest-red text-xl font-bold phone:text-lg ">
                      {" "}
                      All Notes{" "}
                    </p>{" "}
                    <span className="text-crest-orange text-lg">
                      ({objectiveNotesLength})
                    </span>{" "}
                  </div>
                  <Button
                    variant="primaryPrimaryTwo500"
                    onClick={() => {
                      setDisplayNote(true);
                      setShowObjectiveNotes(false);
                      setEditingNote(null);
                    }}
                  >
                    {" "}
                    <div className="flex items-center px-2 gap-1">
                      <Image
                        src="/icons/plus.svg"
                        width={15}
                        height={15}
                        alt="plus"
                      />
                      <span className="text-sm font-normal ">Add note</span>{" "}
                    </div>
                  </Button>{" "}
                </div>
              ) : showObjectiveNotes && objectiveNotesLength === 0 ? (
                <span className={styles.noteButton3}>New Note</span>
              ) : editingNote ? (
                <span className={styles.noteButton2}>Edit Note</span>
              ) : (
                <span className={styles.noteButton}>New Note</span>
              )}
            </div>
          </div>

          {displayNote && (
            <div className="w-full h-full">
              <div>
                <input
                  type="text"
                  placeholder="Enter title"
                  className={styles.noteTitle}
                  value={mainTitle}
                  onChange={({ target }) => {
                    setMainTitle(target.value);
                  }}
                  id="candidate-note-title"
                />
              </div>
              <div className={styles.textFrame}>
                <textarea
                  placeholder="Type something here..."
                  className={styles.messageArea}
                  value={mainMessage}
                  onChange={({ target }) => {
                    setMainMessage(target.value);
                  }}
                  id="candidate-note-body"
                />
              </div>
              <div className={styles.saveButtonArea}>
                <Button
                  variant="primaryPrimaryTwo500"
                  width="full"
                  onClick={() => {
                    addNote(mainTitle, mainMessage);
                  }}
                  id="candidate-note-save"
                >
                  <span className={styles.saveButton}> Save Note</span>
                </Button>
              </div>
              <div
                className="text-[#4856DD] font-medium text-lg mt-6 flex justify-center cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                onClick={() => {
                  getUserNotes();
                  setShowObjectiveNotes(true);
                  setDisplayNote(false);
                }}
                id="candidate-see-notes"
              >
                See Course Notes
              </div>
            </div>
          )}

          {editingNote && (
            <div className="w-full h-full">
              <div>
                <input
                  type="text"
                  readOnly
                  className={styles.noteTitle}
                  value={editingNote.title}
                />
              </div>
              <div className={styles.textFrame}>
                <textarea
                  className={styles.messageArea2}
                  value={editingNote.body}
                  id={`edit-candidate-notebody`}
                  onChange={(e) => {
                    // Update the editingNote with the new body
                    setEditingNote({
                      ...editingNote,
                      body: e.target.value,
                    });
                  }}
                />
              </div>
              <div className={styles.saveButtonArea}>
                <Button
                  variant="primaryRed500"
                  width="full"
                  id="candidate-edit-note-save"
                  onClick={() => {
                    editNote(
                      editingNote.note_id + "",
                      editingNote.body,
                      editingNote.title
                    );
                  }}
                >
                  <span className={styles.saveButton}> Save</span>
                </Button>
              </div>
              <div
                className="text-red500 font-medium text-lg mt-6 flex justify-center cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                id="see-note-after-edit"
                onClick={() => {
                  getUserNotes();
                  setShowObjectiveNotes(true);
                  setDisplayNote(false);
                  setEditingNote(null);
                }}
              >
                See Objective Notes
              </div>
            </div>
          )}

          {showObjectiveNotes && (
            <div className="w-full  h-5/6 mt-4 relative phone:h-full phone:mt-2 ">
              {notes.length > 0
                ? notes
                    .filter(
                      (note1: { task_id: number }) =>
                        note1.task_id === currentTaskId
                    )
                    .slice(indexOfFirstNote, indexOfLastNote)
                    .map(
                      (
                        noteDisplayed: {
                          time: string | number | Date;
                          note_id: string | null | undefined;
                          title: string;
                          body: string | null | undefined;
                        },
                        index
                      ) => (
                        <div
                          key={noteDisplayed.note_id}
                          className="  border border-[#DEDEDE] rounded-lg px-2 py-2 mb-3 max-h-[150px]  "
                        >
                          <div className={styles.noteTitle2}>
                            <div>{noteDisplayed.title}</div>
                          </div>
                          <div
                            // contentEditable="true"
                            className={styles.messageBody2}
                            id={"note" + noteDisplayed.note_id}
                            // onInput={(e) => {
                            //   setNoteBody2(e.currentTarget.textContent + "");
                            // }}
                          >
                            {noteDisplayed.body}
                          </div>
                          <div className="pr-2 text-[#818181] text-sm font-normal mt-2">
                            {new Date(noteDisplayed.time).toDateString()}{" "}
                            {new Date(noteDisplayed.time).toLocaleTimeString()}
                          </div>
                          <div className={styles.noteActionWrapper}>
                            <div className={styles.noteActionWrapper2}>
                              <div className="w-full">
                                <Button
                                  variant="secondaryRed500"
                                  width="full"
                                  onClick={() =>
                                    handleOpenModal(noteDisplayed.note_id)
                                  }
                                  // onClick={() => {
                                  //   deleteNotes(noteDisplayed.note_id + "");
                                  // }}
                                  id={`delete-candidate-note${index}`}
                                >
                                  <span className="text-base font-medium w-full">
                                    Delete
                                  </span>
                                </Button>
                              </div>

                              <div className="w-full">
                                <Button
                                  variant="secondaryPrimaryTwo500"
                                  width="full"
                                  onClick={() => handleEditClick(noteDisplayed)}
                                  id={`edit-candidate-note${index}`}
                                >
                                  <span className="text-base font-medium w-full">
                                    Edit
                                  </span>
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    )
                : null}

              {objectiveNotesLength === 0 ? (
                <div className="w-full h-[80%] flex flex-col justify-center items-center ">
                  <div>
                    <Image
                      src="/icons/openBook.svg"
                      alt="Sort Note"
                      width={isMobile ? "150" : "180"}
                      height={isMobile ? "150" : "180"}
                    />
                  </div>
                  <div className="text-base font-normal text-center phone:text-xs ">
                    You have NO notes for this objective yet. Click on the
                    button below to add one.
                  </div>
                  <div className="mt-8">
                    <Button
                      variant="primaryPrimaryTwo500"
                      onClick={() => {
                        // getUserNote();
                        setShowObjectiveNotes(false);
                        setDisplayNote(true);
                        setEditingNote(null);
                      }}
                    >
                      <Image
                        src="/images/add.svg"
                        alt="Add Note"
                        width={20}
                        height={20}
                      />
                      <span className="px-2 mt-1 phone:mt-0 ">Add note</span>
                    </Button>
                  </div>
                </div>
              ) : null}

              {objectiveNotesLength === 0 ? null : (
                <div className=" flex justify-between absolute bottom-0 w-full cursor-pointer my-3 ">
                  <Image
                    src="/images/active-leftarrow.svg"
                    width={35}
                    height={35}
                    alt="left arrow"
                    className={`${
                      !isLeftArrowVisible
                        ? "disabled opacity-25 cursor-default "
                        : ""
                    }`}
                    onClick={() => {
                      if (isLeftArrowVisible) {
                        handlePageChange("prev");
                      }
                    }}
                  />

                  <Image
                    src="/images/active-rightarrow.svg"
                    width={35}
                    height={35}
                    alt="left arrow"
                    className={` ${
                      !isRightArrowVisible
                        ? "disabled opacity-25 cursor-default"
                        : ""
                    }`}
                    onClick={() => {
                      if (isRightArrowVisible) {
                        handlePageChange("next");
                      }
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LearningSideNote;
