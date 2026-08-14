import Router from "next/router";
import { useSession } from "next-auth/react";
import { MutableRefObject, useEffect, useRef, useState } from "react";
import Image from "next/image";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import { getAllUserNote } from "src/pages/api/user-objectives";
import axios from "axios";
import { appURL } from "src/services/connection";
import NoteModal from "src/Candidate/molecules/NoteModal";
import NoteAdd from "src/Candidate/molecules/NoteAdd";
import Panel from "src/Candidate/atoms/Panel";
import NoteItem from "src/Candidate/molecules/NoteItem";
import Pagination from "src/Candidate/atoms/Pagination";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import Button from "@/admin/atoms/Button";
import NoteDeletionModal from "src/Candidate/atoms/NoteDeletionModal";
import NewNoteIcon from "src/Candidate/atoms/Icons/NewNoteIcon";
import SearchIcon from "src/Candidate/atoms/Icons/SearchIcon";
import SortIcon from "src/Candidate/atoms/Icons/SortIcon";
import SortIconMobile from "src/Candidate/atoms/Icons/SortIconMobile";
import AddNoteIcon from "src/Candidate/atoms/Icons/AddNoteIcon";

function Notes(): JSX.Element {
  const { status, data: session } = useSession();

  const [userNotes, setUserNotes] = useState<any>();
  const [userMainToken, setUserMainToken] = useState("");
  const [currentNotes, setCurrentNotes] = useState<any>();
  const [notes, setNotes] = useState(userNotes);
  const [newNotes, setNewNotes] = useState(notes);
  const [noteReady, setNoteReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  //   const { userData} = props;

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  useEffect(() => {
    if (status === "authenticated" && session) {
      const userToken = session.user.user.token.token.userToken;
      setUserMainToken(userToken);
      getAllUserNote(userToken).then((noteResponse: any) => {
        setUserNotes(noteResponse.data);
        setNotes(noteResponse.data.data);
        setNewNotes(noteResponse.data.data);
        setCurrentNotes(noteResponse.data.data);
        setNoteReady(true);
      });
    }
  }, [status]);

  const selectRef = useRef() as MutableRefObject<HTMLSelectElement>;

  const [showModal, setShowModal] = useState(false);

  const [deletePopup, setDeletePopup] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [noteErrMsg, setNoteErrorMsg] = useState("");

  const [currentTitle, setCurrentTitle] = useState("");
  const [currentNote, setCurrentNote] = useState("");
  const [noteAction, setNoteAction] = useState("");
  const [width, setWidth] = useState<number>(0);
  const [noLearningJourney, setNoLearningJourney] = useState(false);
  // const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentViewNote, setCurrentViewNote] = useState({
    author: "",
    body: "",
    learning_objective: "",
    note_id: "",
    time: "",
    title: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [notesPerPage] = useState(6);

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

  const sortNotes = (noteValue: string) => {
    let sortedNotes: Array<any> = []; // Replace `any` with your note type

    if (noteValue === "First Created") {
      sortedNotes = [...notes].sort(
        (
          a: { time: string | number | Date },
          b: { time: string | number | Date }
        ) => new Date(a.time).getTime() - new Date(b.time).getTime()
      );
    }

    if (noteValue === "Last Created") {
      sortedNotes = [...notes].sort(
        (
          a: { time: string | number | Date },
          b: { time: string | number | Date }
        ) => new Date(b.time).getTime() - new Date(a.time).getTime()
      );
    }

    setNotes(sortedNotes);
    setNewNotes(sortedNotes);

    setCurrentNotes(sortedNotes);
    setUserNotes(sortedNotes);
  };

  const onAddNewNoteClick = () => {
    setIsOpen(false);
    setCurrentViewNote({
      author: "",
      body: "",
      learning_objective: "",
      note_id: "",
      time: "",
      title: "",
    });
    setNoteAction("newNote");
    setShowModal(true);
  };

  const getNoteByID = (id: string) =>
    notes.find((note: any) => note.note_id === id);
  const [taskIdNeeded, setTaskIdNeeded] = useState<any>();
  //  TODO: this will popup view model
  const onViewCallback = (id: string) => {
    setNoteErrorMsg("");
    const noteById = getNoteByID(id);
    setCurrentViewNote(noteById);
    setNoteAction("viewNote");
    setCurrentId(noteById.note_id);
    setTaskIdNeeded(noteById.task_id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setDeletePopup(false);
  };

  const editNote = (title: string, note: string) => {
    //  console.log(title, note);
    setNoteErrorMsg("");
    if (title === "") {
      setNoteErrorMsg("Please enter note title");
    } else if (note === "") {
      setNoteErrorMsg("Please enter note content");
    } else {
      setShowLoading(true);
      const updataData = {
        note_body: note,
        note_title: title,
        task_id_needed: taskIdNeeded,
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
            getAllUserNote(userMainToken).then((noteResponse: any) => {
              setUserNotes(noteResponse.data);
              setNotes(noteResponse.data.data);
              setNewNotes(noteResponse.data.data);
              setCurrentNotes(noteResponse.data.data);
              setShowLoading(false);
              closeModal();
            });
          }
        })
        .catch(() => {
          setShowLoading(false);
        });
    }
  };

  const onDeleteCallback = (id: string) => {
    let targetNote = "";
    if (taskIdNeeded === "N/A") {
      targetNote = "other-note";
    } else {
      targetNote = "note";
    }

    fetch(`${appURL}/user-objective/${targetNote}/${id}/delete`, {
      method: "POST",
      headers: {
        Authorization: `Token ${session?.user.user.token.token.userToken}`,
      },
    })
      .then((res) => {
        if (res.ok) {
          getAllUserNote(userMainToken).then((noteResponse: any) => {
            setUserNotes(noteResponse.data);
            setNotes(noteResponse.data.data);
            setNewNotes(noteResponse.data.data);
            setCurrentNotes(noteResponse.data.data);
            setShowLoading(false);
            closeModal();
          });
        }
      })
      .catch(() => {
        setCurrentId("");
      });
  };

  const filterNotes = (searchValue: string) => {
    if (searchValue === "") {
      setUserNotes(notes);
      // setNotes(notes);
      // setNewNotes(notes);
      setCurrentNotes(notes);
    } else {
      const searchedNoted = notes.filter((filterVal: any) => {
        if (searchValue === "") {
          return notes;
        }
        if (
          filterVal.title.toLowerCase().includes(searchValue.toLowerCase()) ||
          filterVal.body.toLowerCase().includes(searchValue.toLowerCase())
        ) {
          return filterVal;
        }
        return null;
      });

      setUserNotes(searchedNoted);
      // setNotes(searchedNoted);
      // setNewNotes(searchedNoted);
      setCurrentNotes(searchedNoted);
    }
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
        task_id: "",
      };

      axios
        .post(`${appURL}/user-objective/other-note/add`, request, {
          headers: {
            Authorization: `Token ${session?.user.user.token.token.userToken}`,
          },
        })
        .then(() => {
          //      console.log("notes created", res.data);

          getAllUserNote(userMainToken).then((noteResponse: any) => {
            //  console.log("testing note....", noteResponse);
            setUserNotes(noteResponse.data);
            setNotes(noteResponse.data.data);
            setNewNotes(noteResponse.data.data);
            setCurrentNotes(noteResponse.data.data);
            // newNotes.slice(indexOfFirstItem, indexOfLastItem)
            // setCurrentNotes(noteResponse.data.slice(indexOfFirstItem, indexOfLastItem))

            setShowLoading(false);
            closeModal();
          });
        })
        .catch(() => {
          setShowLoading(false);
        });
    }
  };

  // console.log("new notes", newNotes);

  const displaySelectOption = () => {
    if (isMobile) {
      setIsOpen(!isOpen);
    } else {
      selectRef.current.focus();
      if (isOpen) {
        selectRef.current.blur();
        setIsOpen(false);
      } else {
        // @ts-ignore
        selectRef.current.showPicker();
        setIsOpen(true);
      }
    }
  };

  // console.log("PPPPPPPP",currentNotes.length)

  // const hideSelectOption=()=>{
  //    selectRef.current.blur();
  // }

  const popDelete = (id: string, taskID?: any) => {
    setDeletePopup(true);
    setTaskIdNeeded(taskID);
    console.log(id, "........", taskID);
  };

  if (status === "authenticated" && noteReady) {
    return (
      <AppLayout
        userData={session?.user.user.token.token.userData}
        pageTitle="Notes"
        title="My Notes"
      >
        {deletePopup && (
          <NoteDeletionModal
            setShowModal={closeModal}
            onDelete={onDeleteCallback}
            noteToDelete={currentId}
          />
        )}
        {showModal && (
          <NoteModal closeModal={closeModal}>
            <NoteAdd
              closeModal={closeModal}
              showLoading={showLoading}
              currentTitle={currentTitle}
              currentNote={currentNote}
              setCurrentTitle={setCurrentTitle}
              setCurrentNote={setCurrentNote}
              addNote={addNote}
              noteErrMsg={noteErrMsg}
              noteAction={noteAction}
              viewNoteTitle={currentViewNote.title}
              viewNoteBody={currentViewNote.body}
              editNote={editNote}
            />
          </NoteModal>
        )}
        {/* {showDeleteModal && (
          <DeletedNotesModal
            setShowDeleteModal={setShowDeleteModal}
            isMobile={isMobile}
          />
        )} */}
        {noLearningJourney && (
          <div
            className="fixed  z-20  top-0 right-0 bottom-0 left-0  bg-black bg-opacity-50 flex justify-center items-center overflow-y-auto cursor-pointer"
            onClick={() => setNoLearningJourney(false)}
            onKeyDown={() => {}}
            role="button"
            tabIndex={0}
          >
            <div className="bg-crest-white rounded-md w-4/12 h-auto py-20 phone:w-8/12 ">
              <div className="font-bold text-3xl text-center flex justify-center phone:text-base ">
                Great! You have finished your Courses!
              </div>
            </div>
          </div>
        )}

        {
          <div>
            <div className=" w-full flex justify-between ">
              <div className="text-4xl font-medium mt-3 mb-8 phone:mb-3 phone:text-[22px] phone:font-bold ">
                My Notes
              </div>
            </div>

            <Panel>
              <div className="p-3 phone:p-1">
                <div className="flex justify-between mb-11 phone:mb-8 phone:flex-col  phone:w-full">
                  <div className="flex gap-3 flex-row phone:w-full ">
                    <div className="flex phone:w-[85%] border border-[#9D9D9D] rounded-lg items-center px-4 phone:px-4 phone:h-12">
                      <div className="mr-2 ">
                        <SearchIcon />
                      </div>
                      <div className="">
                        <input
                          type="text"
                          className="border-none outline-none phone:w-11/12"
                          placeholder="Search"
                          onChange={({ target }) => filterNotes(target.value)}
                        />
                      </div>
                    </div>

                    <div
                      className="flex flex-row gap-3 phone:w-[45px]"
                      onClick={() => {
                        displaySelectOption();
                      }}
                      tabIndex={0}
                      onKeyDown={() => {}}
                      role="button"
                    >
                      <div className="flex flex-row border border-[#9D9D9D] rounded-lg items-center px-4 phone:px-1 w-50  text-crest-sub-text phone:w-full phone:relative">
                        <div className="phone:w-full  mr-2 phone:mr-0 phone:ml-2  ">
                          {isMobile ? <SortIconMobile /> : <SortIcon />}
                          {/* <Image
                            src={`/icons/${
                              isMobile ? "sortIconmobile" : "sortNoteIcon"
                            }.svg`}
                            alt="Sort Note"
                            width={isMobile ? 18 : 20}
                            height={isMobile ? 18 : 20}
                            onChange={() => displaySelectOption()}
                          /> */}
                        </div>

                        {!isMobile && (
                          <div className="phone:w-[2px] phone:relative">
                            <select
                              onChange={({ target }) => {
                                sortNotes(target.value);
                              }}
                              ref={selectRef}
                              className="phone:w-[2px] phone:py-2.5 border-none outline-none cursor-pointer phone:absolute phone:-left-32 phone:-top-4"
                              defaultValue={isMobile ? "" : "Sort Notes"}
                            >
                              <option disabled value="Sort Notes">
                                Sort Notes
                              </option>
                              <option value="First Created">
                                First Created
                              </option>
                              <option value="Last Created">Last Created</option>
                            </select>
                          </div>
                        )}
                      </div>

                      {/* <div className="phone:w-full">
                        <button
                          type="button"
                          onClick={() => setShowDeleteModal(true)}
                          className="flex items-center rounded-lg border border-[#9D9D9D] outline-none  py-3 px-2 text-crest-sub-text  text-base w-30 phone:text-base phone:w-full "
                        >
                          <Image
                            src="/icons/trash.svg"
                            width={30}
                            height={20}
                          />
                          Deleted notes
                        </button>
                      </div> */}
                    </div>
                  </div>

                  {isOpen && isMobile && (
                    <div className="w-[150px] rounded-lg flex flex-col gap-y-2 absolute top-[72px] right-3 px-2 bg-gray-600 z-50 border-opacity-20 ">
                      <div
                        className="w-full px-2 text-white border-b-[1px] border-white border-opacity-50 py-2"
                        onClick={() => {
                          sortNotes("First Created");
                          setIsOpen(false);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={() => {}}
                      >
                        First Created
                      </div>
                      <div
                        className="w-full px-2 text-white pb-2"
                        onClick={() => {
                          sortNotes("Last Created");
                          setIsOpen(false);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={() => {}}
                      >
                        Last Created
                      </div>
                    </div>
                  )}

                  <div className="visible phone:invisible phone:h-0">
                    <Button
                      variant="primaryPrimaryTwo500"
                      onClick={onAddNewNoteClick}
                    >
                      {/* <Image
                        src="/icons/addNoteIcon.svg"
                        alt="Add Note"
                        width={20}
                        height={20}
                      /> */}
                      <AddNoteIcon />
                      New Notes
                    </Button>
                  </div>
                </div>
                <div
                  className={
                    newNotes.length > 0
                      ? "bg-[#F9FAFB] rounded-md px-4 phone:px-1 py-3 grid grid-cols-3 gap-6 phone:grid-cols-1 phone:bg-crest-white"
                      : ""
                  }
                >
                  {newNotes.length > 0
                    ? currentNotes.map((note: any) => (
                        <NoteItem
                          key={note.note_id}
                          id={note.note_id}
                          title={note.title}
                          summary={note.body}
                          timestamp={note.time}
                          viewCallback={onViewCallback}
                          deleteCallback={popDelete}
                          setCurrentId={setCurrentId}
                          taskId={note.task_id}
                        />
                      ))
                    : null}
                </div>

                {currentNotes.length > 0 ? null : (
                  <div className="w-full h-72 flex flex-col justify-center items-center ">
                    <div>
                      <Image
                        src="/icons/openBook.svg"
                        alt="Sort Note"
                        width={isMobile ? "180" : "220"}
                        height={isMobile ? "120" : "180"}
                      />
                    </div>
                    <div className="text-[22px] font-normal w-[441px] text-center phone:w-[250px] phone:text-lg ">
                      You have NO notes yet.
                    </div>
                    <div className="invisible phone:visible w-[441px] phone:w-[250px] text-center text-[14px] text-[#7B7B7B]">
                      Click on the button below to start keeping some
                    </div>
                  </div>
                )}
                {currentNotes.length === 0 ? null : (
                  <div className="flex items-center justify-between mt-10 phone:bg-[#F5F5F5] phone:py-3 phone:px-3 ">
                    <span className="font-bold text-sm text-[#3C3C3C] ">
                      {" "}
                      {newNotes.length}{" "}
                      {newNotes.length === 1 ? "Note" : "Notes"}
                    </span>
                    <Pagination
                      currentPage={currentPage}
                      newNotes={newNotes}
                      notesPerPage={notesPerPage}
                      setCurrentPage={setCurrentPage}
                    />
                  </div>
                )}

                {newNotes.length > 0 ? (
                  <div
                    className="invisible phone:visible phone:fixed phone:bottom-2 phone:right-5 w-[64px] h-[64px] "
                    onClick={onAddNewNoteClick}
                    role="button"
                    tabIndex={0}
                    onKeyDown={() => {}}
                  >
                    <NewNoteIcon />
                    {/* <Image
                      src="/icons/NewNoteIcon.svg"
                      alt="Sort Note"
                      width={64}
                      height={64}
                      onClick={onAddNewNoteClick}
                    /> */}
                  </div>
                ) : (
                  <div className="invisible phone:visible phone:w-full phone:text-center">
                    <Button
                      variant="primaryPrimaryTwo500"
                      onClick={onAddNewNoteClick}
                    >
                      <div className="w-full flex place-content-center ">
                        <div className="mt-0.5">
                          <Image
                            src="/icons/plusWhite.svg"
                            alt="Add Note"
                            width={16}
                            height={16}
                          />
                        </div>
                        <div className="ml-1">New Notes</div>
                      </div>
                    </Button>
                  </div>
                )}
              </div>
            </Panel>
          </div>
        }
      </AppLayout>
    );
  }

  return (
    <div className="flex w-full h-screen justify-center items-center">
      <LoadingState />
    </div>
  );
}

export default Notes;
