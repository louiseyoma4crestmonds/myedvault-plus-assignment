"use client";

import { useEffect, useRef, useState } from "react";
import Router from "next/router";
import Image from "next/future/image";
import { CourseBackgroundProps } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import Button from "src/Candidate/atoms/Button";
import VideoScreen from "src/Candidate/atoms/CourseLibraryComponents/VideoScreen";
import CourseProgressBar from "src/Candidate/atoms/CourseLibraryComponents/CourseProgressBar";
import TaskCard from "src/Candidate/molecules/CourseLibraryComponents/TaskCard";
import ModuleCard from "src/Candidate/molecules/CourseLibraryComponents/ModuleCard";

import CourseAnalysisData from "src/Candidate/molecules/CourseLibraryComponents/CourseAnalysisData";
import CourseNoteFrame from "src/Candidate/molecules/CourseLibraryComponents/CourseNoteFrame";
import NoteList from "src/Candidate/molecules/CourseLibraryComponents/NoteList";
import AppHeader from "src/Candidate/molecules/AppHeader";

import {
  createNewNote,
  deleteModuleNote,
  editModuleNote,
  getCourseById4CourseLibrary,
  getUserCourseScore,
  getUserScore,
  updateModuleStatus4CourseLibrary,
  updateTaskStatus4CourseLibrary,
  updateUserCourseEndTimeByCourseId,
  updateUserCourseStatus4Library,
  updateUserModuleScore4Library,
  updateUserTaskScore4Library,
} from "src/pages/api/course-manager";

import TrackCurrentObjective from "@/admin/molecules/Course-Library-Components/TrackCurrentObjective";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { getAllUserNote } from "src/pages/api/user-objectives";
import NoteDeletionModal from "src/Candidate/atoms/NoteDeletionModal";
import OverviewPage from "../CourseOverviewBackground/OverviewPage";

import styles from "./LearnersPageBackground.module.css";
import PdfViewer from "../PdfBuilder/PdfViewer";

function LearnersPageBackground(props: CourseBackgroundProps): JSX.Element {
  const { UserData, isMobile } = props;

  const [tabIndex, setTabIndex] = useState(1);
  const [mobileTabIndex, setMobileTabIndex] = useState(1);
  const [displayNewNote, setDisplayNote] = useState(false);
  const [pageReady, setPageReady] = useState(false);
  const [completedModuleSize, setCompletedModuleSize] = useState(0);
  const [showTargetObjectiveModal, setShowTargetObjectiveModal] =
    useState(false);

  const [editNoteId, setEditNoteId] = useState(0);

  const [courseDetails, setCourseDetails] = useState<any>();
  const [currentTask, setCurrentTask] = useState<any>();
  const [videoBtnText, setVideoBtnText] = useState("Start Module");
  const [playVideo, setPlayVideo] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [mainMessageBody, setMainMessageBody] = useState<React.ReactNode>();
  const [statePop, setStatePop] = useState("");
  const [objectiveButtonText, setObjectiveButtonText] = useState("");
  const [mainModalTitle, setMainModalTitle] = useState(
    "Objective Completed 🎉"
  );
  const [blinkState, setBlinkState] = useState(false);
  // const [currentHasQuiz, setCurrentHasQuiz] = useState(false)

  const [rewatchStatus, setRewatchStatus] = useState(false);
  const [userNotes, setUserNotes] = useState<any>();
  const [displayNoteList, setDisplayNoteList] = useState(false);
  const [showMore, setShowMore] = useState(true);

  const [isLastModule, setIsLastModule] = useState(false);
  const [isLastTask, setIsLastTask] = useState(false);

  const [noteErrMsg, setNoteErrorMsg] = useState("");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [deletePopup, setDeletePopup] = useState(false);
  const [currentId, setCurrentId] = useState(0);
  const [noteMode, setNoteMode] = useState("new");
  const [videoTotalDuration, setVideoTotalDuration] = useState("00:00:00");
  const [docTotalDuration, setDocTotalDuration] = useState("00:00:00");
  const [score, setScore] = useState<any>(0);
  const [userName, setUserName] = useState<any>();
  const [role, setRole] = useState<any>("");

  console.log(setRole, setIsLastModule);
  // const [htmlStrings, setHtmlStrings] = useState("");
  //  const PdfReader = dynamic(() => import('../PdfReader'), { ssr: false });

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
    let newSconds = seconds;
    newSconds -= hours * 3600;
    // seconds -= hours * 3600;
    const minutes = Math.floor(newSconds / 60);

    newSconds -= minutes * 60;
    return [pad(hours), pad(minutes), pad(newSconds)].join(":");
  }

  useEffect(() => {
    getCourseById4CourseLibrary(
      UserData.token,
      Number(`${localStorage.getItem("candidate_course_id")}`)
    ).then(async (res) => {
      console.log("Videon testing res", res.data?.data?.user_module);

      let videoDuration = "00:00:00";
      let docDuration = "00:00:00";

      localStorage.setItem("quizStatus", "notStarted");
      localStorage.removeItem("quizScore");
      localStorage.removeItem("quizTotalScore");
      localStorage.removeItem("quizLength");
      localStorage.removeItem("quizCorrect");
      localStorage.removeItem("quizWrong");
      localStorage.removeItem("modalStatus");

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

      const moduleCompleted = res.data.data.user_module.filter(
        (moduleAvailable: any) =>
          moduleAvailable.module.progress_status === "COMPLETED"
      );

      let currentModule = res.data.data.user_module.filter(
        (module: any) => module.module.progress_status === "IN PROGRESS"
      );

      if (Array.isArray(currentModule) && currentModule.length !== 0) {
        setRewatchStatus(false);
      } else {
        currentModule = res.data.data.user_module.filter(
          (module: any) => module.module.position === 1
        );
        setRewatchStatus(true);
      }

      if (currentModule[0].module.has_children) {
        const availTask = currentModule[0].module.module_task.filter(
          (availTask1: any) => availTask1.progress_status === "IN PROGRESS"
        );

        //  console.log("AVAILABLE TASKKKKKK", currentModule);

        if (
          availTask[0].position >= currentModule[0].module.module_task.length
        ) {
          localStorage.setItem("isCurrentModuleLastTask", "true");

          if (
            Number(currentModule[0].module.position) <
            Number(res.data?.data?.user_module.length)
          ) {
            /* eslint-disable */
            const nextModule = res.data?.data?.user_module.filter(
              (trackModule: any) => {
                return (
                  trackModule.module.position ===
                  Number(currentModule[0].module.position) + 1
                );
              }
            );
            /* eslint-enable */
            if (nextModule[0].module.has_children) {
              localStorage.setItem("nextIsModule", "true");
              localStorage.setItem(
                "nextModuleId",
                nextModule[0].module.module_id
              );
              localStorage.setItem(
                "nextTaskId",
                nextModule[0].module.module_task[0].task_id
              );
            } else {
              setIsLastModule(true);
              setIsLastTask(true);
              localStorage.setItem("isCurrentCourseLastModule", "true");
              localStorage.setItem("nextIsModule", "false");
              localStorage.setItem("nextModuleId", "");
              localStorage.setItem("nextTaskId", "");
            }
          } else {
            setIsLastModule(true);
            setIsLastTask(true);
            localStorage.setItem("isCurrentCourseLastModule", "true");
            localStorage.setItem("nextIsModule", "false");
            localStorage.setItem("nextModuleId", "");
            localStorage.setItem("nextTaskId", "");
          }

          // localStorage.setItem("nextIsModule", "false");
          // localStorage.setItem("nextModuleId", "");
          // localStorage.setItem("nextTaskId", "");

          setIsLastTask(true);
        } else {
          console.log("POSITION THESER THAN POSITION////////////");
          localStorage.setItem("isCurrentModuleLastTask", "false");

          // *******

          localStorage.setItem("nextIsModule", "true");

          const taskTT = currentModule[0].module.module_task.filter(
            (availTask1: any) =>
              Number(availTask1.position) === Number(availTask[0].position + 1)
          );

          localStorage.setItem("nextTaskId", taskTT[0].task_id);
        }

        console.log("AVAILABLE TASK first", availTask);
        localStorage.setItem("candidate-current-isModuleOnly", `${false}`);
        localStorage.setItem(
          "candidate-current-taskId",
          `${availTask[0].task_id}`
        );
        localStorage.setItem(
          "candidate-current-moduleId",
          `${currentModule[0].module.module_id}`
        );

        console.log("CHECKING CURRENT TASK....", availTask[0]);

        setCurrentTask(availTask[0]);
        //  setCurrentHasQuiz(availTask[0])
      } else {
        localStorage.setItem("candidate-current-isModuleOnly", `${true}`);
        localStorage.setItem(
          "candidate-current-taskId",
          `${currentModule[0].module.module_id}`
        ); // ${currentModule[0].module.module.id}
        localStorage.setItem(
          "candidate-current-moduleId",
          `${currentModule[0].module.module_id}`
        );

        // console.log("AVAILABLE TASK first2222", currentModule[0].module, "-----------",await readFileFromUrl("https://crestlearn-profile-photos.s3.eu-west-2.amazonaws.com/media/output_page.html",UserData.token));
        setCurrentTask(currentModule[0].module);
        //  setHtmlStrings(await readFileFromUrl("https://crestlearn-profile-photos.s3.eu-west-2.amazonaws.com/media/output_page.html",UserData.token))
        //    setCurrentHasQuiz(currentModule[0].module.module_task.length>0)

        if (
          moduleCompleted.length >= res.data.data.user_module.length - 1 ||
          res.data.data.user_module.length <= 1
        ) {
          setIsLastModule(true);
          console.log("we are in last module.....");
          localStorage.setItem("isCurrentCourseLastModule", "true");

          localStorage.setItem("nextIsModule", "false");
          localStorage.setItem("nextModuleId", "");
          localStorage.setItem("nextTaskId", "");

          // ****
          setIsLastTask(true);
        } else {
          localStorage.setItem("isCurrentCourseLastModule", "false");

          const nextModule = res.data.data.user_module.filter(
            (moduleAvailable: any) =>
              moduleAvailable.module.position ===
              Number(currentModule[0].module.position + 1)
          );
          //  console.log("]]]]]]]]]]]", nextModule);

          if (nextModule[0].module.has_children) {
            localStorage.setItem("nextIsModule", "true");

            localStorage.setItem(
              "nextModuleId",
              nextModule[0].module.module_id
            );
            localStorage.setItem(
              "nextTaskId",
              nextModule[0].module.module_task[0].task_id
            );
          } else {
            localStorage.setItem("nextIsModule", "false");
            localStorage.setItem(
              "nextModuleId",
              nextModule[0].module.module_id
            );
            localStorage.setItem("nextTaskId", nextModule[0].module.module_id);
          }
        }
      }

      console.log(">>>>>>>>>>>>>>>.", res.data.data);
      setCourseDetails(res.data.data);

      setCompletedModuleSize(
        res.data.data.user_module.filter(
          (module: any) => module.module.progress_status === "COMPLETED"
        ).length
      );

      getAllUserNote(UserData.token).then((noteResponse: any) => {
        setUserNotes(
          noteResponse.data.data.filter(
            (notesNeeded: { task_id: number }) =>
              notesNeeded.task_id ===
              Number(localStorage.getItem("candidate-current-moduleId"))
          )
        );

        setDisplayNote(
          noteResponse.data.data.filter(
            (notesNeeded: { task_id: number }) =>
              notesNeeded.task_id ===
              Number(localStorage.getItem("candidate-current-moduleId"))
          ).length < 1
        );
        setDisplayNoteList(
          noteResponse.data.data.filter(
            (notesNeeded: { task_id: number }) =>
              notesNeeded.task_id ===
              Number(localStorage.getItem("candidate-current-moduleId"))
          ).length > 0
        );

        if (UserData.token !== undefined) {
          getUserScore(0, UserData.token).then((scoreResponse) => {
            setScore(scoreResponse?.data?.total_score);
          });
        }
        setUserName(`${UserData.user.first_name} ${UserData.user.last_name}`);

        setPageReady(true);
      });
    });

    // console.log("KKKKKKKKKKKKK",isLastTask,"//////",isLastModule)
  }, []);

  useEffect(() => {
    setVideoBtnText(
      currentTask?.progress_status === "NOT STARTED"
        ? `Start Module 1/${courseDetails.number_of_module}`
        : currentTask?.content_type.split("/")[0] === "video"
        ? "Watch Lesson"
        : "Read Document"
    );
  }, [currentTask]);

  function startVideo() {
    setShowTargetObjectiveModal(false);
    setBlinkState(false);
    setPlayVideo(true);
    setVideoEnded(false);
  }

  function getLockedObjectiveAndQuizMessage(phase: string) {
    return (
      <div>
        To access this {phase}, please complete the previous {phase} in this
        learning journey.
      </div>
    );
  }
  function getCompletedObjectiveAndQuizMessage(phase: string) {
    return (
      <div>
        You have successfully completed this {phase}! You can no longer access
        this {phase} as it has already been completed. Would you like to proceed
        to your current {phase}?
      </div>
    );
  }

  const setModalValue = (title2: string) => {
    if (title2 === "Objective Completed") {
      setStatePop("Completed");
      setObjectiveButtonText("objective");
      setMainModalTitle("Objective Completed 🎉");
      setMainMessageBody(getCompletedObjectiveAndQuizMessage("objective"));
    } else if (title2 === "Objective Locked") {
      setStatePop("locked");
      setObjectiveButtonText("objective");
      setMainModalTitle("Objective Locked");
      setMainMessageBody(getLockedObjectiveAndQuizMessage("objective"));
    }
  };

  const loadAndPlayNewTask = (
    taskId: number,
    isModuleOnly: boolean,
    status: string,
    mainModuleId: number
  ) => {
    console.log(
      ".....",
      status,
      "xxxxxxxxxxxxxxx",
      courseDetails,
      "yyyyyyyyy",
      mainModuleId
    );
    if ((status === "IN PROGRESS" || status === "COMPLETED") && isModuleOnly) {
      setCurrentTask(
        courseDetails.user_module.filter(
          (module: { module: { module_id: number } }) =>
            module.module.module_id === mainModuleId
        )[0].module
      );
      localStorage.setItem("candidate-current-isModuleOnly", `${isModuleOnly}`);
      localStorage.setItem("candidate-current-taskId", `${taskId}`);
      localStorage.setItem("candidate-current-moduleId", `${mainModuleId}`);

      console.log(
        "AAAAAAAAAAAAAA",
        courseDetails.user_module.filter(
          (module: { module: { module_id: number } }) =>
            module.module.module_id === mainModuleId
        )[0].module.content_type
      );

      const contType = courseDetails.user_module.filter(
        (module: { module: { module_id: number } }) =>
          module.module.module_id === mainModuleId
      )[0].module.content_type;

      if (contType.split("/")[0] === "video") {
        startVideo();
      } else {
        setPlayVideo(true);
      }
    } else if (
      (status === "IN PROGRESS" || status === "COMPLETED") &&
      !isModuleOnly
    ) {
      setCurrentTask(
        courseDetails.user_module
          .filter(
            (module: any) =>
              module.module.module_id === Number(`${mainModuleId}`)
          )[0]
          .module.module_task.filter(
            (module2: any) => module2.task_id === Number(`${taskId}`)
          )[0]
      );
      localStorage.setItem("candidate-current-isModuleOnly", `${isModuleOnly}`);
      localStorage.setItem("candidate-current-taskId", `${taskId}`);
      localStorage.setItem("candidate-current-moduleId", `${mainModuleId}`);

      console.log(
        "ZZZZZZZZZZ",
        courseDetails.user_module
          .filter(
            (module: any) =>
              module.module.module_id === Number(`${mainModuleId}`)
          )[0]
          .module.module_task.filter(
            (module2: any) => module2.task_id === Number(`${taskId}`)
          )[0].content_type
      );

      const contType = courseDetails.user_module
        .filter(
          (module: any) => module.module.module_id === Number(`${mainModuleId}`)
        )[0]
        .module.module_task.filter(
          (module2: any) => module2.task_id === Number(`${taskId}`)
        )[0].content_type;

      // startVideo();
      if (contType.split("/")[0] === "video") {
        startVideo();
      } else {
        setShowTargetObjectiveModal(false);
        setBlinkState(false);
        setPlayVideo(true);
        setVideoEnded(false);
      }
    } else if (
      status === "NOT STARTED" &&
      isModuleOnly &&
      taskId !== currentTask.id
    ) {
      console.log("GO TO CURRENT OBJECTIVE");
      setModalValue("Objective Locked");
      setShowTargetObjectiveModal(true);
    } else if (
      status === "NOT STARTED" &&
      !isModuleOnly &&
      taskId !== currentTask.id
    ) {
      console.log("GO TO CURRENT OBJECTIVE");
      setModalValue("Objective Locked");
      setShowTargetObjectiveModal(true);
    } else if (
      status === "NOT STARTED" &&
      isModuleOnly &&
      taskId === currentTask.id
    ) {
      updateModuleStatus4CourseLibrary(
        taskId,
        Number(`${localStorage.getItem("candidate_course_id")}`),
        "IN PROGRESS",
        UserData.token
      ).then(() => {
        localStorage.setItem(
          "candidate-current-isModuleOnly",
          `${isModuleOnly}`
        );
        // localStorage.setItem("candidate-current-taskId",isModuleOnly===true?currentTask.id:currentTask.task_id)
        localStorage.setItem("candidate-current-taskId", `${taskId}`);
        localStorage.setItem("candidate-current-moduleId", `${mainModuleId}`);

        startVideo();
      });
    } else if (
      status === "NOT STARTED" &&
      !isModuleOnly &&
      taskId === currentTask.id
    ) {
      updateTaskStatus4CourseLibrary(
        taskId,
        "IN PROGRESS",
        UserData.token
      ).then(() => {
        localStorage.setItem(
          "candidate-current-isModuleOnly",
          `${isModuleOnly}`
        );
        // localStorage.setItem("candidate-current-taskId",isModuleOnly===true?currentTask.id:currentTask.task_id)
        localStorage.setItem("candidate-current-taskId", `${taskId}`);
        localStorage.setItem("candidate-current-moduleId", `${mainModuleId}`);
        startVideo();
      });
    }

    console.log("bbbbbbbb222222222222", taskId, "mmmmmmmm", mainModuleId);
  };

  // *******************************************

  const submit = () => {
    setShowLoading(true);
    const status = "COMPLETED";

    if (localStorage.getItem("candidate-current-isModuleOnly") === "true") {
      updateUserModuleScore4Library(
        Number(`${localStorage.getItem("candidate-current-moduleId")}`),
        status,
        100,
        1,
        1,
        0,
        UserData.token
      )
        .then(() => {
          if (isLastModule && isLastTask && status === "COMPLETED") {
            updateUserCourseStatus4Library(
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              "COMPLETED",
              UserData.token
            ).then(() => {
              getUserCourseScore(
                Number(`${localStorage.getItem("candidate_user_course_id")}`),
                UserData.token
              ).then(() => {
                updateUserCourseEndTimeByCourseId(
                  Number(`${localStorage.getItem("candidate_user_course_id")}`),
                  UserData.token
                ).then(() => {
                  Router.push(
                    "/candidate/course-library/my-courses/learners-page/course-completed"
                  );
                });
              });
            });
          } else if (localStorage.getItem("nextIsModule") === "true") {
            updateModuleStatus4CourseLibrary(
              Number(`${localStorage.getItem("nextModuleId")}`),
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              "IN PROGRESS",
              UserData.token
            ).then(() => {
              updateTaskStatus4CourseLibrary(
                Number(`${localStorage.getItem("nextTaskId")}`),
                "IN PROGRESS",
                UserData.token
              ).then(() => {
                getUserCourseScore(
                  Number(`${localStorage.getItem("candidate_user_course_id")}`),
                  UserData.token
                ).then(() => {
                  window.location.reload();
                });
              });
            });
          } else {
            updateModuleStatus4CourseLibrary(
              Number(`${localStorage.getItem("nextModuleId")}`),
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              "IN PROGRESS",
              UserData.token
            ).then(() => {
              window.location.reload();
            });
          }
        })
        .catch(() => {});
    } else {
      updateUserTaskScore4Library(
        Number(`${localStorage.getItem("candidate-current-taskId")}`),
        status,
        100,
        1,
        1,
        0,
        UserData.token
      )
        .then(() => {
          console.log(
            "CHECKING IF LASTTTTTTTTTTTT",
            isLastModule,
            "...",
            isLastTask,
            "..",
            status
          );
          if (isLastModule && isLastTask && status === "COMPLETED") {
            console.log("CHECKING IF LASTTTTTTTTTTTT    is last");
            updateModuleStatus4CourseLibrary(
              Number(`${localStorage.getItem("candidate-current-moduleId")}`),
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              "COMPLETED",
              UserData.token
            ).then(() => {
              console.log("CHECKING IF LASTTTTTTTTTTTT  course section 1");
              updateUserCourseStatus4Library(
                Number(`${localStorage.getItem("candidate_user_course_id")}`),
                "COMPLETED",
                UserData.token
              ).then(() => {
                getUserCourseScore(
                  Number(`${localStorage.getItem("candidate_user_course_id")}`),
                  UserData.token
                ).then(() => {
                  Router.push(
                    "/candidate/course-library/my-courses/learners-page/course-completed"
                  );
                  // Router.push(
                  //   "/candidate/course-library/my-courses/learners-page"
                  // );
                  //  window.location.reload()
                });
              });
            });
          } else if (localStorage.getItem("nextIsModule") === "true") {
            updateModuleStatus4CourseLibrary(
              Number(`${localStorage.getItem("nextModuleId")}`),
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              "IN PROGRESS",
              UserData.token
            ).then(() => {
              // console.log(
              //   "CHECKING IF LASTTTTTTTTTTTT inside next module id",
              //   Number(`${localStorage.getItem("nextModuleId")}`)
              // );
              updateTaskStatus4CourseLibrary(
                Number(`${localStorage.getItem("nextTaskId")}`),
                "IN PROGRESS",
                UserData.token
              ).then(() => {
                console.log(
                  "CHECKING IF LASTTTTTTTTTTTT inside next task id",
                  Number(`${localStorage.getItem("nextTaskId")}`)
                );

                getUserCourseScore(
                  Number(`${localStorage.getItem("candidate_user_course_id")}`),
                  UserData.token
                ).then(() => {
                  window.location.reload();
                });
              });
            });
          } else {
            console.log("kkkkkkkkkkkkkk");
            updateModuleStatus4CourseLibrary(
              Number(`${localStorage.getItem("nextModuleId")}`),
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              "IN PROGRESS",
              UserData.token
            );
          }
        })
        .catch((err) => err);
    }
    // }
  };

  // **************************************************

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
    // console.log(currentId, "KKKK", "fikujhkejndfkojned");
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
            setUserNotes(
              noteResponse.data.data.filter(
                (notesNeeded: { task_id: number }) =>
                  notesNeeded.task_id ===
                  Number(localStorage.getItem("candidate-current-moduleId"))
              )
            );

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
        setUserNotes(
          noteResponse.data.data.filter(
            (notesNeeded: { task_id: number }) =>
              notesNeeded.task_id ===
              Number(localStorage.getItem("candidate-current-moduleId"))
          )
        );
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
    console.log("testing add now note");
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
          //    console.log("notes created", res.data);
          getAllUserNote(UserData.token).then((noteResponse: any) => {
            //   console.log("testing note..after creation..", noteResponse);
            setUserNotes(
              noteResponse.data.data.filter(
                (notesNeeded: { task_id: number }) =>
                  notesNeeded.task_id ===
                  Number(localStorage.getItem("candidate-current-moduleId"))
              )
            );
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

  // const [isLoaded, setIsLoaded] = useState(false);
  // const [hasError, setHasError] = useState(false);
  const objectRef = useRef<HTMLObjectElement | null>(null);

  function handleDocumentCompletion() {
    //  console.log("Child iframe says document finished!");
    setPlayVideo(false);
    setVideoEnded(true);
    setRewatchStatus(false);
  }
  window.addEventListener("message", function (event) {
    if (event.data?.type === "DOCUMENT_FINISHED") {
      // Your custom logic here
      handleDocumentCompletion();
    }
  });

  useEffect(() => {
    const iframe = objectRef.current;
    if (!iframe) return;

    iframe.onload = () => {
      try {
        const iframeDoc = iframe?.contentWindow?.document;

        iframeDoc?.addEventListener("scroll", () => {
          const scrollTop = iframeDoc.documentElement.scrollTop;
          const scrollHeight = iframeDoc.documentElement.scrollHeight;
          const clientHeight = iframeDoc.documentElement.clientHeight;

          if (scrollTop + clientHeight >= scrollHeight) {
            console.log("Reached bottom of PDF");
          }
        });
      } catch (err) {
        console.log(
          "Cannot access iframe content (cross-origin or PDF viewer)"
        );
      }
    };
  }, []);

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
            )}

            <div className={styles.leftPane}>
              {/* {showTargetObjectiveModal && (
                <TrackCurrentObjective
                  message={mainMessageBody}
                  title={mainModalTitle}
                  buttonText={objectiveButtonText}
                  setShowModal={setShowTargetObjectiveModal}
                  statePop={statePop}
                  setBlinkState={setBlinkState}
                  isMobile={isMobile}
                />
              )} */}

              {isMobile && (
                <div className="w-full h-[60px] phone:h-auto bg-[#c2c2c2]">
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

              <div className={styles.videoScreen}>
                <input
                  type="hidden"
                  value={currentTask.has_quiz}
                  id="videoHasQuizVal"
                />
                {currentTask.content_type.split("/")[0] === "video" ? (
                  <VideoScreen
                    videoUrl={currentTask.url}
                    playVideo={playVideo}
                    setPlayVideo={setPlayVideo}
                    setVideoEnded={setVideoEnded}
                    setVideoBtnText={setVideoBtnText}
                  />
                ) : (
                  <div
                    className={
                      isMobile
                        ? styles.documentFrameMobile
                        : styles.documentFrame
                    }
                  >
                    <div className="w-full h-full flex justify-center bg-gray-100">
                      <PdfViewer pdfUrl={currentTask.url} isMobile={isMobile} />
                    </div>
                  </div>
                )}

                {playVideo === false && (
                  <div className={styles.buttonFrame}>
                    {videoEnded === false && (
                      <span
                        className="cursor-pointer mt-10"
                        onClick={() => {
                          setPlayVideo(true);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={() => {}}
                      >
                        {!isMobile && (
                          <Image
                            // src={`/icons/courseLibraryIcons/QuizIcon/play-circle.svg`}
                            src={`/icons/courseLibraryIcons/QuizIcon/${
                              currentTask.content_type.split("/")[0] === "video"
                                ? "play-circle"
                                : "document-text"
                            }.svg`}
                            alt="quiz"
                            width={84}
                            height={84}
                          />
                        )}
                      </span>
                    )}

                    <div
                      className={`h-[48px] phone:flex-col phone:gap-y-4 phone:h-auto flex gap-x-4 ${
                        videoEnded ? "pl-6" : ""
                      }`}
                    >
                      <Button
                        variant="playButton"
                        width={"normal"}
                        onClick={() => {
                          setPlayVideo(true);
                          setVideoEnded(false);
                        }}
                        id="watchVideoBtn"
                      >
                        <span className="flex gap-x-2 items-center">
                          {videoEnded && (
                            <Image
                              width={16}
                              height={16}
                              src={
                                "/icons/courseLibraryIcons/videoPageIcons/refresh.svg"
                              }
                              alt="refresh"
                            />
                          )}
                          {videoBtnText}
                        </span>
                      </Button>

                      {videoEnded &&
                        rewatchStatus === false &&
                        currentTask.progress_status !== "COMPLETED" && (
                          <Button
                            variant="playButton"
                            width={"normal"}
                            onClick={() => {
                              if (currentTask.has_quiz) {
                                Router.push(
                                  "/candidate/course-library/my-courses/learners-page/quiz/quiz-intro"
                                );
                              } else {
                                // update current task and next task
                                submit();
                              }
                            }}
                            id="videoStartQuiz"
                          >
                            <span className="flex gap-x-2  items-center">
                              {isLastTask &&
                              !currentTask.has_quiz &&
                              localStorage.getItem(
                                "isCurrentCourseLastModule"
                              ) === "true"
                                ? "Complete Course"
                                : currentTask.has_quiz
                                ? "Go to Course Quiz"
                                : localStorage.getItem(
                                    "candidate-current-isModuleOnly"
                                  ) === "true" &&
                                  localStorage.getItem("nextIsModule") ===
                                    "true"
                                ? "Go to Next Module"
                                : localStorage.getItem(
                                    "candidate-current-isModuleOnly"
                                  ) === "false" &&
                                  isLastTask &&
                                  localStorage.getItem("nextIsModule") ===
                                    "true"
                                ? "Go to Next Module"
                                : isLastModule === false &&
                                  localStorage.getItem(
                                    "candidate-current-isModuleOnly"
                                  ) === "true"
                                ? "Go to Next Module"
                                : "Go to Next Task"}
                              {/* {currentHasQuiz?"Go to Course Quiz":"Go to Next Task"} */}
                              <Image
                                width={16}
                                height={16}
                                src={
                                  "/icons/courseLibraryIcons/videoPageIcons/right.svg"
                                }
                                alt="arrow"
                              />
                            </span>
                          </Button>
                        )}
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.overviewAndNoteSection}>
                {isMobile && currentTask.progress_status !== "COMPLETED" && (
                  <div className="w-full h-12">
                    <div className={styles.docButtonArea}>
                      {currentTask.content_type.split("/")[0] !== "video" && (
                        <div className="flex items-center gap-x-2">
                          <img
                            src="/icons/doc-info-circle.svg"
                            width={16}
                            height={16}
                            alt="info"
                          />
                          <span className="text-[12px] text-[#FC4409]">
                            Please study all document before taking next step
                          </span>
                        </div>
                      )}
                      <Button
                        variant="quizPrimaryBlue500"
                        width={isMobile ? "full" : "normal"}
                        onClick={() => {
                          if (currentTask.has_quiz) {
                            Router.push(
                              "/candidate/course-library/my-courses/learners-page/quiz/quiz-intro"
                            );
                          } else {
                            // update current task and next task
                            submit();
                          }
                        }}
                      >
                        <span className="phone:w-full  ml-2 flex gap-x-2 phone:justify-center items-center ">
                          {isLastTask &&
                          !currentTask.has_quiz &&
                          localStorage.getItem("isCurrentCourseLastModule") ===
                            "true"
                            ? "Complete Course"
                            : currentTask.has_quiz
                            ? "Go to Course Quiz"
                            : localStorage.getItem(
                                "candidate-current-isModuleOnly"
                              ) === "true" &&
                              localStorage.getItem("nextIsModule") === "true"
                            ? "Go to Next Module"
                            : localStorage.getItem(
                                "candidate-current-isModuleOnly"
                              ) === "false" &&
                              isLastTask &&
                              localStorage.getItem("nextIsModule") === "true"
                            ? "Go to Next Module"
                            : isLastModule === false &&
                              localStorage.getItem(
                                "candidate-current-isModuleOnly"
                              ) === "true"
                            ? "Go to Next Module"
                            : "Go to Next Task"}
                          {/* {currentHasQuiz?"Go to Course Quiz":"Go to Next Task"} */}
                          <Image
                            width={16}
                            height={16}
                            src={
                              "/icons/courseLibraryIcons/videoPageIcons/right.svg"
                            }
                            alt="arrow"
                          />
                        </span>
                      </Button>
                    </div>
                  </div>
                )}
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
                    <div className={styles.desktopControlTab}>
                      <div className="w-1/2 flex">
                        <div
                          className={`${
                            tabIndex === 1
                              ? styles.overviewTab
                              : styles.moduleTab
                          }`}
                          onClick={() => {
                            setTabIndex(1);
                          }}
                          tabIndex={0}
                          onKeyDown={() => {}}
                          role="button"
                          id="leanersOverviewTab"
                        >
                          Overview
                        </div>
                        <div
                          className={`${
                            tabIndex === 1
                              ? styles.moduleTab
                              : styles.overviewTab
                          }`}
                          onClick={() => {
                            setTabIndex(2);
                          }}
                          tabIndex={0}
                          onKeyDown={() => {}}
                          role="button"
                          id="leanersNoteTab"
                        >
                          Notes
                        </div>
                      </div>

                      <input
                        type="hidden"
                        value={currentTask.content_type.split("/")[0]}
                        id="contentTypeCheck"
                      />
                      <div className="mr-8">
                        {currentTask.content_type.split("/")[0] === "video" ? (
                          ""
                        ) : currentTask.progress_status !== "COMPLETED" ? (
                          <div className={styles.docButtonArea}>
                            <Button
                              variant="quizPrimaryBlue500"
                              width={"normal"}
                              onClick={() => {
                                if (currentTask.has_quiz) {
                                  Router.push(
                                    "/candidate/course-library/my-courses/learners-page/quiz/quiz-intro"
                                  );
                                } else {
                                  // update current task and next task
                                  submit();
                                }
                              }}
                              id="learningSubmitBtn"
                            >
                              <span className="ml-2 flex gap-x-2 items-center ">
                                {isLastTask &&
                                !currentTask.has_quiz &&
                                localStorage.getItem(
                                  "isCurrentCourseLastModule"
                                ) === "true"
                                  ? "Complete Course"
                                  : currentTask.has_quiz
                                  ? "Go to Course Quiz"
                                  : localStorage.getItem(
                                      "candidate-current-isModuleOnly"
                                    ) === "true" &&
                                    localStorage.getItem("nextIsModule") ===
                                      "true"
                                  ? "Go to Next Module"
                                  : localStorage.getItem(
                                      "candidate-current-isModuleOnly"
                                    ) === "false" &&
                                    isLastTask &&
                                    localStorage.getItem("nextIsModule") ===
                                      "true"
                                  ? "Go to Next Module"
                                  : isLastModule === false &&
                                    localStorage.getItem(
                                      "candidate-current-isModuleOnly"
                                    ) === "true"
                                  ? "Go to Next Module"
                                  : "Go to Next Task"}
                                {/* {currentHasQuiz?"Go to Course Quiz":"Go to Next Task"} */}
                                <Image
                                  width={16}
                                  height={16}
                                  src={
                                    "/icons/courseLibraryIcons/videoPageIcons/right.svg"
                                  }
                                  alt="arrow"
                                />
                              </span>
                            </Button>
                          </div>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {isMobile ? (
                  mobileTabIndex === 1 ? (
                    <div className={styles.courseAnalysisSection}>
                      <div className={styles.titleArea3}>
                        {localStorage.getItem("courseTitle")}
                      </div>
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
                    <div className={styles.courseAnalysisSection2}>
                      <div className={styles.titleArea2}>
                        {localStorage.getItem("courseTitle")}
                      </div>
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
                          moduleTitle={currentTask.title}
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
        {showTargetObjectiveModal && (
          <TrackCurrentObjective
            message={mainMessageBody}
            title={mainModalTitle}
            buttonText={objectiveButtonText}
            setShowModal={setShowTargetObjectiveModal}
            statePop={statePop}
            setBlinkState={setBlinkState}
            isMobile={isMobile}
          />
        )}
      </div>
    );
  }

  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default LearnersPageBackground;
