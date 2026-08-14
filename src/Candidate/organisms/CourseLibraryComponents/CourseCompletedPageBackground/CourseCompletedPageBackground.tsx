import Image from "next/future/image";

import { useEffect, useRef, useState } from "react";
import Router from "next/router";
import CourseProgressBar from "src/Candidate/atoms/CourseLibraryComponents/CourseProgressBar";
import TaskCard from "src/Candidate/molecules/CourseLibraryComponents/TaskCard";
import ModuleCard from "src/Candidate/molecules/CourseLibraryComponents/ModuleCard";

import CourseAnalysisData from "src/Candidate/molecules/CourseLibraryComponents/CourseAnalysisData";
import CourseNoteFrame from "src/Candidate/molecules/CourseLibraryComponents/CourseNoteFrame";
import NoteList from "src/Candidate/molecules/CourseLibraryComponents/NoteList";
import OverviewPage from "src/Candidate/organisms/CourseLibraryComponents/CourseOverviewBackground/OverviewPage";
import { CourseBackgroundProps } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import AppHeader from "src/Candidate/molecules/AppHeader";
import Button from "src/Candidate/atoms/Button";

import {
  createNewNote,
  deleteModuleNote,
  editModuleNote,
  getCourseById4CourseLibrary,
  getUserCourseScore,
  getUserCourseTimeSpent,
  getUserScore,
} from "src/pages/api/course-manager";
import Congratulations from "src/Candidate/molecules/CourseLibraryComponents/QuizComponents/Congratulations";
import PerformanceSummary from "src/Candidate/molecules/CourseLibraryComponents/PerformanceSummary";
import { getAllUserNote } from "src/pages/api/user-objectives";
import VideoScreen from "src/Candidate/atoms/CourseLibraryComponents/VideoScreen";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import NoteDeletionModal from "src/Candidate/atoms/NoteDeletionModal";
import styles from "./CourseCompletedPageBackground.module.css";

function CourseCompletedPageBackground(
  props: CourseBackgroundProps
): JSX.Element {
  const { UserData, isMobile } = props;

  //  console.log(UserData);
  const [tabIndex, setTabIndex] = useState(1);
  const [mobileTabIndex, setMobileTabIndex] = useState(1);
  const [displayNewNote, setDisplayNote] = useState(true);
  const [showPerfromanceSummary, setShowPerfromanceSummary] = useState(false);
  const [videoBtnText, setVideoBtnText] = useState("Start Module");

  const [courseDetails, setCourseDetails] = useState<any>();
  const [currentTask, setCurrentTask] = useState<any>();
  const [pageReady, setPageReady] = useState(false);
  const [completedModuleSize, setCompletedModuleSize] = useState(0);
  const [blinkState, setBlinkState] = useState(false);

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
  const [playVideo, setPlayVideo] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [editNoteId, setEditNoteId] = useState(0);
  const [videoTotalDuration, setVideoTotalDuration] = useState("00:00:00");
  const [docTotalDuration, setDocTotalDuration] = useState("00:00:00");
  // const [courseDuration, setCourseDuration] = useState("00:00:00");
  const [averageScore, setAverageScore] = useState(0);
  const [score, setScore] = useState<any>(0);
  const [userName, setUserName] = useState<any>();
  const [role, setRole] = useState<any>("");
  const [viewDocument, setViewDocument] = useState(false);

  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const objectRef = useRef<HTMLObjectElement | null>(null);
  // const [startDate, setStartDate] = useState("")
  // const [endDate, setEndDate] = useState("")
  // const startDate = new Date('2025-11-27T10:00:00');
  // const endDate = new Date('2025-11-28T14:30:45');

  const [difference, setDifference] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  console.log(setRole);

  console.log(videoBtnText, videoEnded);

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
    // seconds -= hours * 3600;
    const minutes = Math.floor(newSeconds / 60);
    newSeconds -= minutes * 60;
    return [pad(hours), pad(minutes), pad(newSeconds)].join(":");
  }

  const calculateTimeSpent = (start1: string, end1: string) => {
    const diffInMillis = Math.abs(
      new Date(end1).getTime() - new Date(start1).getTime()
    );

    // Convert milliseconds to seconds (delta)
    let delta = Math.floor(diffInMillis / 1000);

    // Calculate hours, minutes, and seconds
    const hours = Math.floor(delta / 3600); // Total hours
    delta -= hours * 3600; // Subtract the counted hours in seconds

    const minutes = Math.floor(delta / 60); // Minutes remaining after accounting for whole hours
    delta -= minutes * 60; // Subtract the counted minutes in seconds

    const seconds = delta; // Seconds remaining

    setDifference({ hours, minutes, seconds });
  };

  // useEffect(() => {

  // }, [startDate, endDate]);

  useEffect(() => {
    getCourseById4CourseLibrary(
      UserData.token,
      Number(`${localStorage.getItem("candidate_course_id")}`)
    ).then((courseResponse: any) => {
      //  setCourseDuration(courseResponse.data.data.duration);

      setCourseDetails(courseResponse.data.data);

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

      setCompletedModuleSize(
        courseResponse.data.data.user_module.filter(
          (module: any) => module.module.progress_status === "COMPLETED"
        ).length
      );

      getAllUserNote(UserData.token).then((noteResponse: any) => {
        setUserNotes(noteResponse.data.data);

        setDisplayNote(noteResponse.data.data.length < 1);
        setDisplayNoteList(noteResponse.data.data.length > 0);

        if (UserData.token !== undefined) {
          getUserScore(0, UserData.token).then((scoreResponse) => {
            setScore(scoreResponse?.data?.total_score);
          });
        }
        setUserName(`${UserData.user.first_name} ${UserData.user.last_name}`);

        getUserCourseScore(
          Number(`${localStorage.getItem("candidate_user_course_id")}`),
          UserData.token
        ).then((scoreDetailResponse) => {
          // console.log("HHHHHHHHHHHHHHHH",scoreDetailResponse)
          setAverageScore(scoreDetailResponse.data.average_score);

          getUserCourseTimeSpent(
            Number(`${localStorage.getItem("candidate_user_course_id")}`),
            UserData.token
          ).then((timespentResponse) => {
            calculateTimeSpent(
              timespentResponse.data.data.start_time,
              timespentResponse.data.data.end_time
            );

            setCurrentTask(
              localStorage.getItem("candidate-current-isModuleOnly") === "false"
                ? courseResponse.data?.data?.user_module
                    .filter(
                      (module: any) =>
                        module.module.id ===
                        Number(
                          `${localStorage.getItem(
                            "candidate-current-moduleId"
                          )}`
                        )
                    )
                    .filter(
                      (module2: any) =>
                        module2.module.id ===
                        Number(
                          `${localStorage.getItem("candidate-current-taskId")}`
                        )
                    )
                : courseResponse.data?.data?.user_module.filter(
                    (module: any) =>
                      module.module.module_id ===
                      Number(
                        `${localStorage.getItem("candidate-current-taskId")}`
                      )
                  )
            );
            setCourseDetails(courseResponse.data.data);

            setCompletedModuleSize(
              courseResponse.data.data.user_module.filter(
                (module: any) => module.module.progress_status === "COMPLETED"
              ).length
            );

            setPageReady(true);

            console.log(
              "SSSSSSSSSSSSS",
              courseResponse.data?.data?.user_module.filter(
                (module: any) =>
                  module.module.module_id ===
                  Number(`${localStorage.getItem("candidate-current-taskId")}`)
              )
            );
          });
        });

        // setPageReady(true);
      });
    });
  }, []);

  useEffect(() => {
    getCourseById4CourseLibrary(
      UserData.token,
      Number(`${localStorage.getItem("candidate_course_id")}`)
    ).then(() => {
      //  console.log("Videon testing res",res.data?.data?.user_module)
      // setCurrentTask(
      //   localStorage.getItem("candidate-current-isModuleOnly") === "false"
      //     ? res.data?.data?.user_module
      //         .filter(
      //           (module: any) =>
      //             module.module.id ===
      //             Number(
      //               `${localStorage.getItem("candidate-current-moduleId")}`
      //             )
      //         )
      //         .filter(
      //           (module2: any) =>
      //             module2.module.id ===
      //             Number(`${localStorage.getItem("candidate-current-taskId")}`)
      //         )
      //     : res.data?.data?.user_module.filter(
      //         (module: any) =>
      //           module.module.id ===
      //           Number(`${localStorage.getItem("candidate-current-taskId")}`)
      //       )
      // );
      // setCourseDetails(res.data.data);
      // setCompletedModuleSize(
      //   res.data.data.user_module.filter(
      //     (module: any) => module.module.progress_status === "COMPLETED"
      //   ).length
      // );
    });
  }, []);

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

  const displayDeletePopup = (id: number) => {
    setCurrentId(id);
    setDeletePopup(true);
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

  function startVideo() {
    // setShowTargetObjectiveModal(false)
    setBlinkState(false);
    setPlayVideo(true);
    setVideoEnded(false);
    setViewDocument(false);
  }

  const loadAndPlayNewTask = (
    taskId: number,
    isModuleOnly: boolean,
    status: string,
    mainModuleId: number
  ) => {
    // console.log("XXXXXXXXXXXXX",courseDetails)
    localStorage.setItem("candidate-current-isModuleOnly", `${isModuleOnly}`);
    // localStorage.setItem("candidate-current-taskId",isModuleOnly===true?currentTask.id:currentTask.task_id)
    localStorage.setItem("candidate-current-taskId", `${taskId}`);
    localStorage.setItem("candidate-current-moduleId", `${mainModuleId}`);
    // console.log("AAAAAAAA",courseDetails.user_module
    //         .filter(
    //           (module: any) =>
    //             module.module.module_id === Number(`${mainModuleId}`)
    //         )[0])

    setCurrentTask(
      isModuleOnly === false
        ? courseDetails.user_module
            .filter(
              (module: any) =>
                module.module.module_id === Number(`${mainModuleId}`)
            )[0]
            .module.module_task.filter(
              (module2: any) => module2.task_id === Number(`${taskId}`)
            )[0]
        : courseDetails.user_module.filter(
            (module: any) =>
              module.module.module_id === Number(`${mainModuleId}`)
          )[0].module
    );

    const contType =
      isModuleOnly === false
        ? courseDetails.user_module
            .filter(
              (module: any) =>
                module.module.module_id === Number(`${mainModuleId}`)
            )[0]
            .module.module_task.filter(
              (module2: any) => module2.task_id === Number(`${taskId}`)
            )[0].content_type
        : courseDetails.user_module.filter(
            (module: any) =>
              module.module.module_id === Number(`${mainModuleId}`)
          )[0].module.content_type;

    if (contType.split("/")[0] === "video") {
      startVideo();
    } else {
      setBlinkState(false);
      setVideoEnded(false);
      setPlayVideo(false);
      setViewDocument(true);
    }

    // console.log(isModuleOnly,"bbbbbbbb222222222222",taskId,"mmmmmmmm",mainModuleId)

    //  console.log("HHHHHHHHH",isModuleOnly===false?
    //         courseDetails.user_module.filter((module:any)=> module.module.module_id===Number(`${mainModuleId}`))
    //         [0].module.module_task.filter((module2:any)=> module2.task_id===Number(`${taskId}`))[0]
    //         :courseDetails.user_module.filter((module:any)=>module.module.module_id===Number(`${mainModuleId}`))[0].module
    //       )
  };

  const handleLoad = () => {
    setIsLoaded(true);
    setHasError(false);
  };

  if (pageReady) {
    return (
      <div className={styles.frame}>
        <AppHeader score={score} userName={userName} role={role} />

        <div className={styles.innerFrame}>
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
                <div className={styles.topPane}>
                  <Button
                    variant="secondaryBlackFrame"
                    onClick={() => {
                      Router.push(
                        "/candidate/course-library/my-courses/all-courses"
                      );
                    }}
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
                                activate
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
                              activate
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
            )}

            {isMobile && (
              <div className="w-full h-[60px] phone:h-auto bg-[#c2c2c2] ">
                <div className={styles.backButtonArea}>
                  <Button
                    variant="secondaryBlackFrame"
                    onClick={() => {
                      Router.push(
                        "/candidate/course-library/my-courses/all-courses"
                      );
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
              </div>
            )}

            <div className={styles.leftPane}>
              <div className={styles.videoScreen}>
                <div className="w-full h-full flex flex-col justify-between phone:justify-start">
                  <div
                    className={`w-full h-auto phone:mt-4 flex justify-center items-center overflow-y-hidden`}
                  >
                    {showPerfromanceSummary && (
                      <PerformanceSummary
                        setShowPerfromanceSummary={setShowPerfromanceSummary}
                        isMobile={isMobile}
                        courseDuration={difference}
                        averageScore={averageScore}
                      />
                    )}

                    {playVideo && (
                      <VideoScreen
                        videoUrl={currentTask.url}
                        playVideo={playVideo}
                        setPlayVideo={setPlayVideo}
                        setVideoEnded={setVideoEnded}
                        setVideoBtnText={setVideoBtnText}
                      />
                    )}

                    {viewDocument && (
                      <div className={styles.documentFrame}>
                        {!isLoaded && !hasError && (
                          <div className={styles.loadingDiv}>
                            Loading content...
                          </div>
                        )}
                        {hasError && (
                          <p>
                            Failed to load object. The content might not be
                            supported.
                          </p>
                        )}

                        {/* <PdfViewer pdfUrl={currentTask.url}/> */}

                        <object
                          type="application/pdf"
                          data={currentTask.url}
                          className={styles.iframeComponent}
                          ref={objectRef}
                          onLoad={handleLoad}
                          style={{ display: isLoaded ? "block" : "flex" }}
                        >
                          loading issues
                        </object>
                      </div>
                    )}

                    {!playVideo && !viewDocument && (
                      <Congratulations
                        variant="page"
                        isMobile={isMobile}
                        courseTitle={courseDetails.title}
                        modules={courseDetails.number_of_module}
                        averageScore={averageScore}
                      />
                    )}
                  </div>
                  <div className="w-full h-[15%] phone:h-auto px-[24px] py-[20px] phone:py-0 border-t-[1px] border-[#DEDEDE]">
                    <div className={styles.controlPanel}>
                      <div className={styles.leftButtonArea}>
                        <Button
                          variant="secondaryBlue500"
                          width={"normal"}
                          onClick={() => {
                            Router.push(
                              "/candidate/course-library/my-courses/all-courses"
                            );
                          }}
                        >
                          <span className="phone:w-full flex gap-x-2 items-center justify-center">
                            <Image
                              src="/icons/courseLibraryIcons/QuizIcon/discover.svg"
                              width={16}
                              height={16}
                              alt="discover"
                            />
                            <span>Go to Dashboard</span>
                          </span>
                        </Button>
                        <Button
                          variant="quizPrimaryBlue500"
                          width={"normal"}
                          onClick={() => {
                            setShowPerfromanceSummary(true);
                          }}
                        >
                          <span className="flex phone:w-full gap-x-2 items-center justify-center">
                            <Image
                              src="/icons/courseLibraryIcons/QuizIcon/diagram.svg"
                              width={16}
                              height={16}
                              alt="diagram"
                            />
                            <span>View Performance Summary</span>
                          </span>
                        </Button>
                      </div>
                      {/* <div className="w-[104px] h-[24px] flex gap-x-[16px] phone:invisible phone:w-0">
                      <Image
                        src="/icons/courseLibraryIcons/QuizIcon/settings1.svg"
                        alt=""
                        width={24}
                        height={24}
                      />
                      <Image
                        src="/icons/courseLibraryIcons/QuizIcon/expand1.svg"
                        alt=""
                        width={24}
                        height={24}
                      />
                      <Image
                        src="/icons/courseLibraryIcons/QuizIcon/more.svg"
                        alt=""
                        width={24}
                        height={24}
                      />
                    </div> */}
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
                        id="leanersOverviewTab"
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
                        id="leanersNoteTab"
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

  return <div>Loading</div>;
}

export default CourseCompletedPageBackground;
