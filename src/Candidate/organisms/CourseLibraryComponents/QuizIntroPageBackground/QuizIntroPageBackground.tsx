import Image from "next/future/image";
import router from "next/router";
import { useEffect, useState } from "react";
import CourseProgressBar from "src/Candidate/atoms/CourseLibraryComponents/CourseProgressBar";
import TaskCard from "src/Candidate/molecules/CourseLibraryComponents/TaskCard";
import ModuleCard from "src/Candidate/molecules/CourseLibraryComponents/ModuleCard";

import CourseAnalysisData from "src/Candidate/molecules/CourseLibraryComponents/CourseAnalysisData";
import CourseNoteFrame from "src/Candidate/molecules/CourseLibraryComponents/CourseNoteFrame";
import NoteList from "src/Candidate/molecules/CourseLibraryComponents/NoteList";
import QuizIntro from "src/Candidate/molecules/CourseLibraryComponents/QuizComponents/QuizIntro";
import Button from "src/Candidate/atoms/Button";

import OverviewPage from "src/Candidate/organisms/CourseLibraryComponents/CourseOverviewBackground/OverviewPage";
import { CourseBackgroundProps } from "@/sharedComponents/TypeDefinition/ObjectTypes";

import AppHeader from "src/Candidate/molecules/AppHeader";

import {
  createNewNote,
  deleteModuleNote,
  editModuleNote,
  getCourseById4CourseLibrary,
  getModuleQuizDetail4Courselibrary,
  getTaskQuizDetail4Courselibrary,
  getUserScore,
} from "src/pages/api/course-manager";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { getAllUserNote } from "src/pages/api/user-objectives";
import NoteDeletionModal from "src/Candidate/atoms/NoteDeletionModal";
import styles from "./QuizIntroPageBackground.module.css";

function QuizIntroPageBackground(props: CourseBackgroundProps): JSX.Element {
  const { UserData, isMobile } = props;

  // console.log("USER DATA", UserData);

  const [courseDetails, setCourseDetails] = useState<any>();
  const [currentTask, setCurrentTask] = useState<any>();
  const [pageReady, setPageReady] = useState(false);
  const [completedModuleSize, setCompletedModuleSize] = useState(0);
  const [userNotes, setUserNotes] = useState<any>();
  const [displayNoteList, setDisplayNoteList] = useState(false);

  const [tabIndex, setTabIndex] = useState(1);
  const [mobileTabIndex, setMobileTabIndex] = useState(1);
  const [displayNewNote, setDisplayNote] = useState(false);
  const [blinkState, setBlinkState] = useState(false);
  const [noteErrMsg, setNoteErrorMsg] = useState("");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [deletePopup, setDeletePopup] = useState(false);
  const [currentId, setCurrentId] = useState(0);
  const [noteMode, setNoteMode] = useState("new");
  const [editNoteId, setEditNoteId] = useState(0);
  const [videoTotalDuration, setVideoTotalDuration] = useState("00:00:00");
  const [docTotalDuration, setDocTotalDuration] = useState("00:00:00");

  const [moduleTitle, setModuleTitle] = useState("");
  const [numberOfQuestion, setNumberOfQuestion] = useState(0);
  const [passMark, setPassMark] = useState(0);
  const [score, setScore] = useState<any>(0);
  const [userName, setUserName] = useState<any>();
  const [role, setRole] = useState<any>("");
  const [showMore, setShowMore] = useState(true);

  console.log(setRole);

  function timestrToSec(timestr: any) {
    const parts = timestr.split(":");
    return parts[0] * 3600 + parts[1] * 60 + +parts[2];
  }

  function pad(num: any) {
    if (num < 10) {
      return "0" + num;
    }
    return "" + num;
  }

  function formatTime(seconds: any) {
    const hours = Math.floor(seconds / 3600);
    // seconds -= hours * 3600;
    let newSeconds = seconds;
    newSeconds -= hours * 3600;
    const minutes = Math.floor(newSeconds / 60);
    newSeconds -= minutes * 60;
    return [pad(hours), pad(minutes), pad(newSeconds)].join(":");
  }

  useEffect(() => {
    getCourseById4CourseLibrary(
      UserData.token,
      Number(`${localStorage.getItem("candidate_course_id")}`)
    ).then((res) => {
      let videoDuration = "00:00:00";
      let docDuration = "00:00:00";

      console.log("))))))))))", res.data?.data);

      if (res.data?.data?.user_module.length > 0) {
        res.data?.data?.user_module.forEach((module: any) => {
          if (module.module.has_children) {
            module.module.module_task.forEach((moduleTask: any) => {
              if (moduleTask.content_type.split("/")[0] === "video") {
                const totalSeconds =
                  timestrToSec(videoDuration) +
                  timestrToSec(moduleTask.duration);
                const totalTimeFormatted = formatTime(totalSeconds);
                videoDuration = totalTimeFormatted;
              } else {
                const totalSeconds =
                  timestrToSec(docDuration) + timestrToSec(moduleTask.duration);
                const totalTimeFormatted = formatTime(totalSeconds);
                docDuration = totalTimeFormatted;
              }
            });
          } else if (module.module.content_type.split("/")[0] === "video") {
            const totalSeconds =
              timestrToSec(videoDuration) +
              timestrToSec(module.module.duration);
            const totalTimeFormatted = formatTime(totalSeconds);
            videoDuration = totalTimeFormatted;
          } else {
            const totalSeconds =
              timestrToSec(docDuration) + timestrToSec(module.module.duration);
            const totalTimeFormatted = formatTime(totalSeconds);
            docDuration = totalTimeFormatted;
          }
        });
        setVideoTotalDuration(videoDuration);
        setDocTotalDuration(docDuration);
      }

      //  console.log("Videon testing res",res.data?.data?.user_module)
      //   console.log("Course details????????????????",localStorage.getItem("candidate-current-isModuleOnly")==="false"?
      //   res.data?.data?.user_module.filter((module:any)=> module.module.module_id===Number(`${localStorage.getItem("candidate-current-moduleId")}`))
      //     [0].module.module_task.filter((module2:any)=> module2.task_id===Number(`${localStorage.getItem("candidate-current-taskId")}`))
      //     :res.data?.data?.user_module.filter((module:any)=>module.module.module_id===Number(`${localStorage.getItem("candidate-current-moduleId")}`))
      //  )

      setModuleTitle(
        res.data?.data?.user_module.filter((module: any) => {
          if (
            module.module.module_id ===
            Number(`${localStorage.getItem("candidate-current-moduleId")}`)
          ) {
            return module.module.title;
          }
          return null;
        })[0].module.title
      );

      setCurrentTask(
        localStorage.getItem("candidate-current-isModuleOnly") === "false"
          ? res.data?.data?.user_module
              .filter(
                (module: any) =>
                  module.module.module_id ===
                  Number(
                    `${localStorage.getItem("candidate-current-moduleId")}`
                  )
              )[0]
              .module.module_task.filter(
                (module2: any) =>
                  module2.task_id ===
                  Number(`${localStorage.getItem("candidate-current-taskId")}`)
              )
          : res.data?.data?.user_module.filter(
              (module: any) =>
                module.module.module_id ===
                Number(`${localStorage.getItem("candidate-current-moduleId")}`)
            )
      );

      if (localStorage.getItem("candidate-current-isModuleOnly") === "true") {
        getModuleQuizDetail4Courselibrary(
          UserData.token,
          Number(`${localStorage.getItem("candidate-current-moduleId")}`)
        ).then((moduleDetailsResponse) => {
          console.log("module detyail response", moduleDetailsResponse);
          setNumberOfQuestion(
            moduleDetailsResponse.data.data.number_of_questions
          );
          setPassMark(moduleDetailsResponse.data.data.pass_mark);
        });
      } else {
        getTaskQuizDetail4Courselibrary(
          UserData.token,
          Number(`${localStorage.getItem("candidate-current-taskId")}`)
        ).then((moduleDetailsResponse2) => {
          console.log("task detyail response", moduleDetailsResponse2);
        });
      }
      // setCourses(res.data.data.sort((a: { position: number; }, b: { position: number; }) => a.position - b.position))
      // setCourseDetails(res.data.data.sort((a, b) => a.position - b.position))
      setCourseDetails(res.data.data);

      setCompletedModuleSize(
        res.data.data.user_module.filter(
          (module: any) => module.module.progress_status === "COMPLETED"
        ).length
      );

      getAllUserNote(UserData.token).then((noteResponse: any) => {
        setUserNotes(noteResponse.data.data);

        console.log("NOTEEEEEE", noteResponse.data.data);
        setDisplayNote(noteResponse.data.data.length < 1);
        setDisplayNoteList(noteResponse.data.data.length > 0);

        if (UserData.token !== undefined) {
          getUserScore(0, UserData.token).then((scoreResponse) => {
            setScore(scoreResponse?.data?.total_score);
          });
        }
        setUserName(`${UserData.user.first_name} ${UserData.user.last_name}`);

        setPageReady(true);
      });
    });
  }, []);

  const loadAndPlayNewTask = (
    taskId: number,
    isModuleOnly: boolean,
    status: string
  ) => {
    console.log(taskId, isModuleOnly, status);
  };

  const popEditNote = (
    title: string,
    note: string,
    id: number,
    noteId: number
  ) => {
    setNoteMode("edit");
    setNoteBody(note);
    setNoteTitle(title);
    setCurrentId(id);
    setEditNoteId(noteId);
    setDisplayNote(true);
  };

  const editNote = (title: string, note: string) => {
    console.log(currentId, "KKKK", "fikujhkejndfkojned");
    setNoteErrorMsg("");
    if (title === "") {
      setNoteErrorMsg("Please enter note title");
    } else if (note === "") {
      setNoteErrorMsg("Please enter note content");
    } else {
      setShowLoading(true);

      editModuleNote(noteBody, noteTitle, editNoteId, UserData.token).then(
        () => {
          getAllUserNote(UserData.token).then((noteResponse: any) => {
            setUserNotes(noteResponse.data.data);
            setDisplayNoteList(noteResponse.data.data.length > 0);

            setNoteMode("new");
            setDisplayNote(false);
            setShowLoading(false);
          });
        }
      );
    }
  };

  const onDeleteCallback = (id: number) => {
    setDeletePopup(false);
    setShowLoading(true);
    deleteModuleNote(id, UserData.token).then(() => {
      getAllUserNote(UserData.token).then((noteResponse: any) => {
        setUserNotes(noteResponse.data.data);
        setDisplayNoteList(noteResponse.data.data.length > 0);
        setNoteBody("");
        setNoteTitle("");

        setShowLoading(false);
      });
    });
  };

  const displayDeletePopup = (id: number) => {
    setCurrentId(id);
    setDeletePopup(true);
  };

  const addNote = () => {
    console.log("DDDDDD");
    setNoteErrorMsg("");
    if (noteTitle === "") {
      setNoteErrorMsg("Please enter note title");
    } else if (noteBody === "") {
      setNoteErrorMsg("Please enter note content");
    } else {
      setShowLoading(true);

      createNewNote(
        Number(`${localStorage.getItem("candidate-current-moduleId")}`),
        noteTitle,
        noteBody,
        UserData.token
      )
        .then((res) => {
          console.log("notes created", res.data);
          getAllUserNote(UserData.token).then((noteResponse: any) => {
            //  console.log("testing note....", noteResponse);
            //  setDisplayNoteList(noteResponse.data.data.length > 0);
            setUserNotes(noteResponse.data.data);
            setNoteBody("");
            setNoteTitle("");
            setShowMore(true);
            setDisplayNote(false);
            setDisplayNoteList(true);

            setShowLoading(false);
          });
        })
        .catch(() => {
          setShowLoading(false);
        });
    }
  };

  if (pageReady) {
    return (
      <div className={styles.frame}>
        <AppHeader score={score} userName={userName} role={role} />

        <div className={styles.innerFrame}>
          <div className={styles.topPane}>
            <Button
              variant="secondaryBlackFrame"
              onClick={() => {
                router.push("/candidate/course-library/my-courses/all-courses");
              }}
              width={"normal"}
            >
              <span className="flex items-center justify-center gap-x-2">
                <img
                  src="/icons/courseLibraryIcons/arrow-left.svg"
                  width={16}
                  height={16}
                  alt="arrow"
                />
                <span className="text-[#262626] text-[16px]">
                  Back to All Courses
                </span>
              </span>
            </Button>
          </div>

          <div className={styles.learningArea}>
            {deletePopup && (
              <NoteDeletionModal
                setShowModal={setDeletePopup}
                onDelete={onDeleteCallback}
                noteToDelete={currentId}
              />
            )}

            {showLoading && (
              <Backdrop>
                <LoadingState />
              </Backdrop>
            )}

            {!isMobile && (
              <div className={styles.rightPane}>
                <div className={styles.rightHeader1}>
                  <span className="text-[#262626]">Course Modules</span>{" "}
                  <span className="text-[#7B7B7B]">
                    ({courseDetails.number_of_module})
                  </span>
                </div>

                <div className={styles.rightInnerFrame}>
                  <div className={styles.rightProgressArea}>
                    <div className={styles.progressText1}>
                      You’ve completed {completedModuleSize} of{" "}
                      {courseDetails.number_of_module}
                    </div>
                    <div className="w-full">
                      <CourseProgressBar
                        completedCourse={completedModuleSize}
                        courseLength={courseDetails.number_of_module}
                        percentagePosition="side"
                      />
                    </div>
                  </div>

                  {courseDetails.user_module.length > 0
                    ? courseDetails.user_module.map(
                        (module: any, index: number) => {
                          if (module.module.has_children) {
                            return (
                              <ModuleCard
                                serialNumber={index + 1}
                                module={module.module}
                                activate={false}
                                loadAndPlayNewTask={loadAndPlayNewTask}
                                blinkState={blinkState}
                                setBlinkState={setBlinkState}
                              />
                            );
                          }
                          return (
                            <TaskCard
                              variant="task"
                              status={module.module.progress_status}
                              serialNumber={index + 1}
                              module={module.module}
                              activate={false}
                              loadAndPlayNewTask={loadAndPlayNewTask}
                              blinkState={blinkState}
                              mainModuleId={module.module.id}
                              setBlinkState={setBlinkState}
                              quizDuration={module.module.quiz_duration}
                            />
                          );
                        }
                      )
                    : null}
                </div>
              </div>
            )}

            <div className={styles.leftPane}>
              <div className={styles.videoScreen}>
                <div className="w-full h-full flex flex-col justify-between">
                  <div className="w-full h-[85%] phone:h-[478px] flex justify-center items-center">
                    <QuizIntro
                      isMobile={isMobile}
                      userName={`${UserData.user.first_name} ${UserData.user.last_name}`}
                      courseTitle={courseDetails.title}
                      moduleTitle={moduleTitle}
                      currentTask={currentTask}
                      numberOfQuestions={numberOfQuestion}
                      passMark={passMark}
                    />
                  </div>
                  <div className="w-full h-[15%] px-[24px] phone:px-0 py-[20px] border-t-[1px] border-[#DEDEDE]">
                    <div className={styles.controlPanel}>
                      {isMobile && (
                        <div className="w-full h-full gap-x-4 flex justify-between">
                          <div className="w-1/2 h-full">
                            <Button
                              variant="blackFrame"
                              width={"full"}
                              onClick={() => {
                                router.push(
                                  "/candidate/course-library/my-courses/learners-page"
                                );
                              }}
                            >
                              <p className="w-full px-[24px]">Back</p>
                            </Button>
                          </div>
                          <div className="w-1/2 h-full">
                            <Button
                              variant="quizPrimaryBlue500"
                              width={"full"}
                              onClick={() => {
                                router.push(
                                  "/candidate/course-library/my-courses/learners-page/quiz/quiz-question"
                                );
                              }}
                            >
                              <p className="w-full px-[24px] phone:px-0">
                                Start Quiz
                              </p>
                            </Button>
                          </div>
                        </div>
                      )}

                      {!isMobile && (
                        <Button
                          variant="blackFrame"
                          width={"normal"}
                          onClick={() => {
                            router.push(
                              "/candidate/course-library/my-courses/learners-page"
                            );
                          }}
                        >
                          <p className="w-full px-[24px]">Back</p>
                        </Button>
                      )}
                      {!isMobile && (
                        <Button
                          variant="quizPrimaryBlue500"
                          width={"normal"}
                          onClick={() => {
                            router.push(
                              "/candidate/course-library/my-courses/learners-page/quiz/quiz-question"
                            );
                          }}
                          id="startQuizBtn"
                        >
                          Start Quiz
                        </Button>
                      )}

                      <div className="w-[104px] phone:w-[54px] h-[24px] flex gap-x-[16px]">
                        {/* <Image
                        src="/icons/courseLibraryIcons/QuizIcon/settings1.svg"
                        alt=""
                        width={24}
                        height={24}
                      /> 
                      {!isMobile && (
                        <Image
                          src="/icons/courseLibraryIcons/QuizIcon/expand1.svg"
                          alt=""
                          width={24}
                          height={24}
                        />
                      )}
                      {!isMobile && (
                        <Image
                          src="/icons/courseLibraryIcons/QuizIcon/more.svg"
                          alt=""
                          width={24}
                          height={24}
                        />
                      )} */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.overviewAndNoteSection}>
                <div className={styles.tabArea}>
                  {isMobile && (
                    <div className={styles.tabAreaMobile}>
                      <div
                        className={`${
                          mobileTabIndex === 1
                            ? styles.mobileTabActive
                            : styles.mobileTabInactive
                        }`}
                        onClick={() => {
                          setMobileTabIndex(1);
                        }}
                        tabIndex={0}
                        onKeyDown={() => {}}
                        role="button"
                      >
                        Overview
                      </div>
                      <div
                        className={`${
                          mobileTabIndex === 2
                            ? styles.mobileTabActive
                            : styles.mobileTabInactive
                        }`}
                        onClick={() => {
                          setMobileTabIndex(2);
                        }}
                        tabIndex={0}
                        onKeyDown={() => {}}
                        role="button"
                      >
                        Module({courseDetails.number_of_module})
                      </div>
                      <div
                        className={`${
                          mobileTabIndex === 3
                            ? styles.mobileTabActive
                            : styles.mobileTabInactive
                        }`}
                        onClick={() => {
                          setMobileTabIndex(3);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={() => {}}
                      >
                        Notes
                      </div>
                    </div>
                  )}

                  {!isMobile && (
                    <div className="w-full flex">
                      <div
                        className={`${
                          tabIndex === 1 ? styles.overviewTab : styles.moduleTab
                        }`}
                        onClick={() => {
                          setTabIndex(1);
                        }}
                        tabIndex={0}
                        onKeyDown={() => {}}
                        role="button"
                      >
                        Overview
                      </div>
                      <div
                        className={`${
                          tabIndex === 1 ? styles.moduleTab : styles.overviewTab
                        }`}
                        onClick={() => {
                          setTabIndex(2);
                        }}
                        tabIndex={0}
                        onKeyDown={() => {}}
                        role="button"
                      >
                        Notes
                      </div>
                    </div>
                  )}
                </div>

                {isMobile ? (
                  mobileTabIndex === 1 ? (
                    <div className={styles.courseAnalysisSection}>
                      <CourseAnalysisData
                        layout={isMobile ? "portrait" : "landscape"}
                        isMobile={isMobile}
                        totalModule={courseDetails.number_of_module}
                        totalQuiz={courseDetails.number_of_quiz}
                        totalVideo={courseDetails.total_video}
                        totalDoc={courseDetails.total_doc}
                        videoDuration={videoTotalDuration}
                        docDuration={docTotalDuration}
                        lastUpdated={courseDetails.date_updated}
                      />
                      <OverviewPage
                        courseDescription={courseDetails.description}
                      />
                    </div>
                  ) : mobileTabIndex === 2 ? (
                    <div className={styles.rightPane}>
                      <div className={styles.rightHeader1}>
                        <span className="text-[#262626]">Course Modules</span>{" "}
                        <span className="text-[#7B7B7B]">
                          ({courseDetails.number_of_module})
                        </span>
                      </div>

                      <div className={styles.rightInnerFrame}>
                        <div className={styles.rightProgressArea}>
                          <div className={styles.progressText1}>
                            You’ve completed {completedModuleSize} of{" "}
                            {courseDetails.number_of_module} modules
                          </div>
                          <div className="w-full">
                            <CourseProgressBar
                              completedCourse={completedModuleSize}
                              courseLength={courseDetails.number_of_module}
                              percentagePosition="side"
                            />
                          </div>
                        </div>
                        {courseDetails.user_module.length > 0
                          ? courseDetails.user_module.map(
                              (module: any, index: number) => {
                                if (module.module.has_children) {
                                  return (
                                    <ModuleCard
                                      serialNumber={index + 1}
                                      module={module.module}
                                      activate={false}
                                      loadAndPlayNewTask={loadAndPlayNewTask}
                                      blinkState={blinkState}
                                      setBlinkState={setBlinkState}
                                    />
                                  );
                                }
                                return (
                                  <TaskCard
                                    variant="task"
                                    status={module.module.progress_status}
                                    serialNumber={index + 1}
                                    module={module.module}
                                    activate={false}
                                    loadAndPlayNewTask={loadAndPlayNewTask}
                                    blinkState={blinkState}
                                    mainModuleId={module.module.module_id}
                                    setBlinkState={setBlinkState}
                                    quizDuration={module.module.quiz_duration}
                                  />
                                );
                              }
                            )
                          : null}
                      </div>
                    </div>
                  ) : (
                    <div className={styles.noteAnalysisSection}>
                      <div className={styles.titleArea2}>
                        {localStorage.getItem("courseTitle")}
                      </div>
                      {displayNewNote && (
                        <CourseNoteFrame
                          setNoteTitle={setNoteTitle}
                          setNoteBody={setNoteBody}
                          noteTitle={noteTitle}
                          noteBody={noteBody}
                          noteErrMsg={noteErrMsg}
                          addNote={addNote}
                          setDisplayNote={setDisplayNote}
                          noteMode={noteMode}
                          editNote={editNote}
                        />
                      )}

                      <div className="w-full flex justify-between items-center phone">
                        <div
                          className={styles.selectOption}
                          onClick={() => {
                            setShowMore(!showMore);
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={() => {}}
                        >
                          <span>All Course Notes</span>
                          <span
                            className={`${
                              showMore
                                ? "rotate-180 transition delay-150 duration-300 ease-in-out"
                                : "rotate-0 transition delay-150 duration-300 ease-in-out"
                            }`}
                          >
                            <Image
                              src={
                                "/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/arrow-down.svg"
                              }
                              width={16}
                              height={16}
                              alt="arrow"
                            />
                          </span>
                        </div>

                        <div className="w-[30%] h-[52px] ">
                          {!displayNewNote && (
                            <Button
                              variant="primaryBlue500"
                              width="full"
                              onClick={() => {
                                setNoteMode("new");
                                setDisplayNote(true);

                                // setDisplayNoteList(false)
                              }}
                            >
                              <p className="w-full flex items-center justify-center gap-x-2">
                                <Image
                                  src="/icons/plusWhite.svg"
                                  alt="Add Note"
                                  width={16}
                                  height={16}
                                />
                                <span>Add new note</span>
                              </p>
                            </Button>
                          )}
                        </div>
                      </div>

                      {displayNoteList && showMore && (
                        <NoteList
                          displayNewNote={displayNewNote}
                          AllUsernote={userNotes}
                          moduleTitle={
                            localStorage.getItem(
                              "candidate-current-isModuleOnly"
                            ) === "true"
                              ? currentTask[0].module.title
                              : currentTask[0].title
                          }
                          displayDeletePopup={displayDeletePopup}
                          popEditNote={popEditNote}
                        />
                      )}
                    </div>
                  )
                ) : null}

                {/* <div className={styles.courseAnalysisSection}>
                                        <CourseAnalysisData layout="landscape"/> 
                                    </div> */}

                {!isMobile ? (
                  tabIndex === 1 ? (
                    <div className={styles.courseAnalysisSection}>
                      <CourseAnalysisData
                        layout={isMobile ? "portrait" : "landscape"}
                        isMobile={isMobile}
                        totalModule={courseDetails.number_of_module}
                        totalQuiz={courseDetails.number_of_quiz}
                        totalVideo={courseDetails.total_video}
                        totalDoc={courseDetails.total_doc}
                        videoDuration={videoTotalDuration}
                        docDuration={docTotalDuration}
                        lastUpdated={courseDetails.date_updated}
                      />
                      <OverviewPage
                        courseDescription={courseDetails.description}
                      />
                    </div>
                  ) : (
                    <div className={styles.noteAnalysisSection}>
                      <div className={styles.titleArea2}>
                        {localStorage.getItem("courseTitle")}
                      </div>
                      {displayNewNote && (
                        <CourseNoteFrame
                          setNoteTitle={setNoteTitle}
                          setNoteBody={setNoteBody}
                          noteTitle={noteTitle}
                          noteBody={noteBody}
                          noteErrMsg={noteErrMsg}
                          addNote={addNote}
                          setDisplayNote={setDisplayNote}
                          noteMode={noteMode}
                          editNote={editNote}
                        />
                      )}

                      <div className="w-full flex justify-between items-center phone">
                        <div
                          className={styles.selectOption}
                          onClick={() => {
                            setShowMore(!showMore);
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={() => {}}
                        >
                          <span>All Course Notes</span>
                          <span
                            className={`${
                              showMore
                                ? "rotate-180 transition delay-150 duration-300 ease-in-out"
                                : "rotate-0 transition delay-150 duration-300 ease-in-out"
                            }`}
                          >
                            <Image
                              src={
                                "/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/arrow-down.svg"
                              }
                              width={16}
                              height={16}
                              alt="arrow"
                            />
                          </span>
                        </div>

                        <div className="w-[30%] h-[52px] ">
                          {!displayNewNote && (
                            <Button
                              variant="primaryBlue500"
                              width="full"
                              onClick={() => {
                                setNoteMode("new");
                                setDisplayNote(true);

                                // setDisplayNoteList(false)
                              }}
                            >
                              <p className="w-full flex items-center justify-center gap-x-2">
                                <Image
                                  src="/icons/plusWhite.svg"
                                  alt="Add Note"
                                  width={16}
                                  height={16}
                                />
                                <span>Add new note</span>
                              </p>
                            </Button>
                          )}
                        </div>
                      </div>

                      {displayNoteList && showMore && (
                        <NoteList
                          displayNewNote={displayNewNote}
                          AllUsernote={userNotes}
                          moduleTitle={
                            localStorage.getItem(
                              "candidate-current-isModuleOnly"
                            ) === "true"
                              ? currentTask[0].module.title
                              : currentTask[0].title
                          }
                          displayDeletePopup={displayDeletePopup}
                          popEditNote={popEditNote}
                        />
                      )}
                    </div>
                  )
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default QuizIntroPageBackground;
