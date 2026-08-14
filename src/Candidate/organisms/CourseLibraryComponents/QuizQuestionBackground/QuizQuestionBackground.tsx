import Image from "next/future/image";

import { useEffect, useState } from "react";
import router from "next/router";
import CourseProgressBar from "src/Candidate/atoms/CourseLibraryComponents/CourseProgressBar";
import TaskCard from "src/Candidate/molecules/CourseLibraryComponents/TaskCard";
import ModuleCard from "src/Candidate/molecules/CourseLibraryComponents/ModuleCard";

import CourseAnalysisData from "src/Candidate/molecules/CourseLibraryComponents/CourseAnalysisData";
import CourseNoteFrame from "src/Candidate/molecules/CourseLibraryComponents/CourseNoteFrame";
import NoteList from "src/Candidate/molecules/CourseLibraryComponents/NoteList";
import OverviewPage from "src/Candidate/organisms/CourseLibraryComponents/CourseOverviewBackground/OverviewPage";
import { CourseBackgroundProps } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import QuizScreen from "src/Candidate/molecules/CourseLibraryComponents/QuizComponents/QuizScreen";
import AppHeader from "src/Candidate/molecules/AppHeader";
import Button from "src/Candidate/atoms/Button";
import {
  createNewNote,
  deleteModuleNote,
  editModuleNote,
  getCourseById4CourseLibrary,
  getModuleQuizDetail4Courselibrary,
  getTaskQuizDetail4Courselibrary,
  getUserCourseScore,
  getUserScore,
} from "src/pages/api/course-manager";
import Backdrop from "@/admin/molecules/Backdrop";
import ModuleAndTaskSummary from "src/Candidate/molecules/CourseLibraryComponents/QuizComponents/ModuleAndTaskSummary";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import QuestionsReviewModal from "src/Candidate/molecules/CourseLibraryComponents/QuestionsReviewModal";
import { getAllUserNote } from "src/pages/api/user-objectives";
import NoteDeletionModal from "src/Candidate/atoms/NoteDeletionModal";
import TimeUpModal from "src/Candidate/molecules/CourseLibraryComponents/TimeUpModal";
import styles from "./QuizQuestionBackground.module.css";

interface NewObjectType {
  [key: number]: string;
}

function QuizQuestionBackground(props: CourseBackgroundProps): JSX.Element {
  const { UserData, isMobile } = props;

  // console.log(UserData);
  const [tabIndex, setTabIndex] = useState(1);
  const [mobileTabIndex, setMobileTabIndex] = useState(1);
  const [displayNewNote, setDisplayNote] = useState(false);

  const [currentQuiz, setCurrentQuiz] = useState<any>();
  const [isLastModule, setIsLastModule] = useState(false);
  const [isLastTask, setIsLastTask] = useState(false);
  const [displayAnalysis, setDisplayAnalysis] = useState(false);
  const [totalCourseScore, setTotalCourseScore] = useState(0);
  const [correntAnswers, setCorrectAnswers] = useState<NewObjectType>({});
  const [wrongAnswers, setWrongAnswers] = useState<NewObjectType>({});

  const [quizScore, setQuizScore] = useState(0);
  // const [courseScore, setCourseScore] = useState(0)
  const [totalQuizQuestion, setTotalQuizQuestion] = useState(0);
  const [correctQuestion, setCorrectQuestion] = useState(0);
  const [failedQuestion, setFailedQuestion] = useState(0);
  const [quizStatus, setQuizStatus] = useState<any>();
  const [noteErrMsg, setNoteErrorMsg] = useState("");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [deletePopup, setDeletePopup] = useState(false);
  const [currentId, setCurrentId] = useState(0);
  const [noteMode, setNoteMode] = useState("new");
  const [userNotes, setUserNotes] = useState<any>();
  const [displayNoteList, setDisplayNoteList] = useState(false);
  const [showMore, setShowMore] = useState(true);
  const [editNoteId, setEditNoteId] = useState(0);
  const [courseDetails, setCourseDetails] = useState<any>();
  const [currentTask, setCurrentTask] = useState<any>();
  const [pageReady, setPageReady] = useState(false);
  const [completedModuleSize, setCompletedModuleSize] = useState(0);
  const [blinkState, setBlinkState] = useState(false);
  const [showQuestionReview, setShowQuestionReview] = useState(false);
  const [videoTotalDuration, setVideoTotalDuration] = useState("00:00:00");
  const [docTotalDuration, setDocTotalDuration] = useState("00:00:00");
  const [score, setScore] = useState<any>(0);
  const [userName, setUserName] = useState<any>();
  const [role, setRole] = useState<any>("");
  const [gameOver, setGameOver] = useState(false);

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
    ).then((courseResponse: any) => {
      console.log("QUIZ MODULEs", courseResponse);

      let videoDuration = "00:00:00";
      let docDuration = "00:00:00";

      if (courseResponse.data?.data?.user_module.length > 0) {
        courseResponse.data?.data?.user_module.forEach((module: any) => {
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

      // getUserCourseScore(
      //                 Number(`${localStorage.getItem("candidate_user_course_id")}`),
      //                  UserData.token)
      //               .then((scoreResponse)=>{
      //                 console.log("VVVVVVVVVVVVV",scoreResponse)
      //               })

      const moduleCompleted = courseResponse.data.data.user_module.filter(
        (moduleAvailable: any) =>
          moduleAvailable.module.progress_status === "COMPLETED"
      );

      //     console.log("gggggggggggggg",moduleCompleted)
      if (
        moduleCompleted.length >=
        courseResponse.data.data.user_module.length - 1
      ) {
        setIsLastModule(true);
      }

      /// check if module or task is completed route user to the learning page
      // courseResponse.data.data.user_module[index] . progress_status==="COMPLETYED"  for Module only
      // else{
      //   localStorage.setItem("next_module_id":courseResponse)
      // }

      setCourseDetails(courseResponse.data.data);

      if (localStorage.getItem("candidate-current-isModuleOnly") === "true") {
        getModuleQuizDetail4Courselibrary(
          UserData.token,
          Number(`${localStorage.getItem("candidate-current-moduleId")}`)
        ).then((moduleDetailsResponse) => {
          console.log("module detyail response", moduleDetailsResponse);
          //   getPassMark(moduleDetailsResponse.data.data.pass_mark);
          //   setQuestionData(moduleDetailsResponse.data.data.quiz_questions);
          setCurrentQuiz(moduleDetailsResponse.data.data);
          if (
            moduleCompleted.length >=
            courseResponse.data.data.user_module.length - 1
          ) {
            // if(isLastModule){
            setIsLastTask(true);
          }
          // else{

          // }

          // setNumberOfQuestion(moduleDetailsResponse.data.data.number_of_questions)
          // setPassMark(moduleDetailsResponse.data.data.pass_mark)

          getAllUserNote(UserData.token).then((noteResponse: any) => {
            setUserNotes(noteResponse.data.data);

            console.log("NOTEEEEEE", noteResponse.data.data);
            setDisplayNote(noteResponse.data.data.length < 1);
            setDisplayNoteList(noteResponse.data.data.length > 0);

            getUserCourseScore(
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              UserData.token
            ).then(() => {
              console.log("total_score courseScoreResponse");
              // setTotalCourseScore(courseScoreResponse.data.)

              if (UserData.token !== undefined) {
                getUserScore(0, UserData.token).then((scoreResponse) => {
                  setScore(scoreResponse?.data?.total_score);
                });
              }
              setUserName(
                `${UserData.user.first_name} ${UserData.user.last_name}`
              );

              setPageReady(true);
            });
          });
        });
      } else {
        getTaskQuizDetail4Courselibrary(
          UserData.token,
          Number(`${localStorage.getItem("candidate-current-taskId")}`)
        ).then((moduleDetailsResponse2) => {
          console.log("task detyail response", moduleDetailsResponse2);

          //  getPassMark(moduleDetailsResponse2.data.data.pass_mark);
          //   setQuestionData(moduleDetailsResponse2.data.data.quiz_questions);
          setCurrentQuiz(moduleDetailsResponse2.data.data);

          // console.log("qqqqqqqqqq", ((courseResponse.data.data.user_module.filter((mode2:any)=>{
          //       return mode2.module.module_id===Number(`${localStorage.getItem("candidate-current-moduleId")}`)
          //     })[0].module.module_task.filter(
          //       (taskSearch:any)=>{
          //         return taskSearch.progress_status==="COMPLETED"
          //       }
          //     ).length)>=(courseResponse.data.data.user_module.filter((mode2:any)=>{
          //       return mode2.module.module_id===Number(`${localStorage.getItem("candidate-current-moduleId")}`)
          //     })[0].module.module_task.length-1))
          //       )

          // console.log("beforeeeeeeeeeee")
          if (
            moduleCompleted.length >=
            courseResponse.data.data.user_module.length - 1
          ) {
            console.log("LAST MODULE......");
            if (courseResponse.data.data.user_module.length > 0) {
              setIsLastTask(
                courseResponse.data.data.user_module
                  .filter(
                    (mode2: any) =>
                      mode2.module.module_id ===
                      Number(
                        `${localStorage.getItem("candidate-current-moduleId")}`
                      )
                  )[0]
                  .module.module_task.filter(
                    (taskSearch: any) =>
                      taskSearch.progress_status === "COMPLETED"
                  ).length >=
                  courseResponse.data.data.user_module.filter(
                    (mode2: any) =>
                      mode2.module.module_id ===
                      Number(
                        `${localStorage.getItem("candidate-current-moduleId")}`
                      )
                  )[0].module.module_task.length -
                    1
              );
            }
          } else {
            console.log("afterbbboreeeeeeeeeee");

            if (courseResponse.data.data.user_module.length > 0) {
              // console.log("9999999999999",courseResponse.data.data.user_module
              //     .filter(
              //       (mode2: any) =>
              //         mode2.module.module_id ===
              //         Number(
              //           `${localStorage.getItem("candidate-current-moduleId")}`
              //         )
              //     )[0]
              //     .module.module_task.filter(
              //       (taskSearch: any) =>
              //         taskSearch.progress_status === "COMPLETED"
              //     ).length >=
              //     courseResponse.data.data.user_module.filter(
              //       (mode2: any) =>
              //         mode2.module.module_id ===
              //         Number(
              //           `${localStorage.getItem("candidate-current-moduleId")}`
              //         )
              //     )[0].module.module_task.length -
              //       1)

              setIsLastTask(
                courseResponse.data.data.user_module
                  .filter(
                    (mode2: any) =>
                      mode2.module.module_id ===
                      Number(
                        `${localStorage.getItem("candidate-current-moduleId")}`
                      )
                  )[0]
                  .module.module_task.filter(
                    (taskSearch: any) =>
                      taskSearch.progress_status === "COMPLETED"
                  ).length >=
                  courseResponse.data.data.user_module.filter(
                    (mode2: any) =>
                      mode2.module.module_id ===
                      Number(
                        `${localStorage.getItem("candidate-current-moduleId")}`
                      )
                  )[0].module.module_task.length -
                    1
              );
            }
          }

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
            setUserName(
              `${UserData.user.first_name} ${UserData.user.last_name}`
            );

            // if(isLastModule){
            //   setIsLastTask(true)
            // }

            setPageReady(true);
          });
        });
      }
    });
  }, []);

  useEffect(() => {
    getCourseById4CourseLibrary(
      UserData.token,
      Number(`${localStorage.getItem("candidate_course_id")}`)
    ).then((res) => {
      console.log("Videon testing res", res.data?.data?.user_module);
      setCurrentTask(
        localStorage.getItem("candidate-current-isModuleOnly") === "false"
          ? res.data?.data?.user_module
              .filter(
                (module: any) =>
                  module.module.id ===
                  Number(
                    `${localStorage.getItem("candidate-current-moduleId")}`
                  )
              )
              .filter(
                (module2: any) =>
                  module2.module.id ===
                  Number(`${localStorage.getItem("candidate-current-taskId")}`)
              )
          : res.data?.data?.user_module.filter(
              (module: any) =>
                module.module.id ===
                Number(`${localStorage.getItem("candidate-current-taskId")}`)
            )
      );
      setCourseDetails(res.data.data);

      setCompletedModuleSize(
        res.data.data.user_module.filter(
          (module: any) => module.module.progress_status === "COMPLETED"
        ).length
      );
    });
  }, []);

  const loadAndPlayNewTask = (
    taskId: number,
    isModuleOnly: boolean,
    status: string
  ) => {
    /// should not select quize from this page////
    console.log(taskId, isModuleOnly, status);
  };

  const displayModuleAndTaskAnalysisModal = (
    qScore: number,
    cScore: number,
    totalQ: number,
    correctQ: number,
    failedQ: number,
    qStatus: string
  ) => {
    setQuizScore(qScore);
    setTotalCourseScore(cScore);
    setTotalQuizQuestion(totalQ);
    setCorrectQuestion(correctQ);
    setFailedQuestion(failedQ);
    setQuizStatus(qStatus);

    setDisplayAnalysis(true);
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
        .then(() => {
          //      console.log("notes created", res.data);
          getAllUserNote(UserData.token).then((noteResponse: any) => {
            //  console.log("testing note....", noteResponse);
            setUserNotes(noteResponse.data.data);
            setNoteBody("");
            setNoteTitle("");
            setDisplayNote(false);
            setDisplayNoteList(true);
            setShowMore(true);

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

            {displayAnalysis && (
              <ModuleAndTaskSummary
                quizScore={quizScore}
                courseScore={totalCourseScore}
                totalQuestion={totalQuizQuestion}
                correctQuestion={correctQuestion}
                failedQuestion={failedQuestion}
                title={currentQuiz.quiz_title}
                TestStaus={quizStatus}
                isLastModule={isLastModule}
                isLastTask={isLastTask}
                setShowQuestionReview={setShowQuestionReview}
              />
            )}

            {showQuestionReview && (
              <QuestionsReviewModal
                title={currentQuiz.quiz_title}
                setShowQuestionReview={setShowQuestionReview}
                wrongAnswers={wrongAnswers}
              />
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
                  {/* <div className="w-full h-[85%] flex justify-center items-center overflow-y-auto"> */}
                  <div className="w-full h-full flex justify-center items-center">
                    <QuizScreen
                      group={courseDetails.group}
                      currentQuiz={currentQuiz}
                      isMobile={isMobile}
                      isLastModule={isLastModule}
                      isLastTask={isLastTask}
                      userToken={UserData.token}
                      displayModuleAndTaskAnalysisModal={
                        displayModuleAndTaskAnalysisModal
                      }
                      courseScore={totalCourseScore}
                      setTotalCourseScore={setTotalCourseScore}
                      correntAnswers={correntAnswers}
                      setCorrectAnswers={setCorrectAnswers}
                      wrongAnswers={wrongAnswers}
                      setWrongAnswers={setWrongAnswers}
                      gameOver={gameOver}
                      setGameOver={setGameOver}
                    />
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
                        role="button"
                        tabIndex={0}
                        onKeyDown={() => {}}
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
                        role="button"
                        tabIndex={0}
                        onKeyDown={() => {}}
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
                        role="button"
                        tabIndex={0}
                        onKeyDown={() => {}}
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
                        role="button"
                        tabIndex={0}
                        onKeyDown={() => {}}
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

                      <div className="w-full flex flex-col">
                        <div className="w-full h-[52px] ">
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
                      </div>
                      {displayNoteList && showMore && (
                        <NoteList
                          displayNewNote={displayNewNote}
                          AllUsernote={userNotes}
                          moduleTitle={currentTask.title}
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
                          moduleTitle={currentTask}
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
        {gameOver && <TimeUpModal setGameOver={setGameOver} />}
      </div>
    );
  }

  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default QuizQuestionBackground;
