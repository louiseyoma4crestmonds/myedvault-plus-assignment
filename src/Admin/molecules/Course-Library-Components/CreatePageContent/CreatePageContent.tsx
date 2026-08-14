import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { useSession } from "next-auth/react";
import Router from "next/router";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import Backdrop from "@/admin/molecules/Backdrop";
import SelectedFile from "@/admin/organisms/SelectedFile";
import {
  ModuleObjectType,
  QuestionArray,
} from "@/sharedComponents/TypeDefinition/ObjectTypes";
import { UserInterface } from "@/admin/Contexts/context";
import AlertModal from "@/sharedComponents/molecules/AlertModal";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import Modal from "@/sharedComponents/molecules/Modal";

import LearningJourneyObjectiveNavBar from "@/admin/atoms/CourseLibraryComponents/LearningJourneyObjectiveNavBar";

import {
  addNewModuleAndQuestions,
  addNewTask,
  createTaskByCourseId,
  publishCourse,
  updateCourseDuration,
} from "src/pages/api/course-manager";
import { getUploadTimeLeft } from "src/services/utilities/getUploadTimeLeft";
import { processFileSize } from "src/services/utilities/processFileSize";
import Loading from "public/images/loading.gif";
// import CreateObjective from "src/Admin/molecules/CourseManagerComponents/AddTaskDetails";
import AddContent from "src/Admin/molecules/CourseManagerComponents/AddContent";
import { addCourseDurations, sumDurations } from "src/pages/api/user";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";
import CourseSavedSuccessfullyModal from "../../CourseSavedSuccessfullyModal";

import PublishCourseSettings from "../PublishCourseSettings";

import styles from "./CreatePageContent.module.css";

type AddLearningJourneyObjectivePageProp = {
  isMobile: boolean;
  returnToCourseList: () => void;
  taskIsWithModule: boolean;
  //  toggleCoursePageNCreateTaskPage: (arg: boolean) => void;
  pageIndex: number;
  setPageIndex: (arg: number) => void;
  userDetails: UserInterface;
  availableTask: any;
  updateDisplayedCourses: () => void;
  setDisplayUpgradeModal: (arg: boolean) => void;
  setTrialText: (arg: any) => void;
  availableGroups: any;
};

function CreatePageContent(
  props: AddLearningJourneyObjectivePageProp
): JSX.Element {
  const { data: session } = useSession();

  const {
    isMobile,
    returnToCourseList,
    taskIsWithModule,
    pageIndex,
    setPageIndex,
    userDetails,
    availableTask,
    updateDisplayedCourses,
    setDisplayUpgradeModal,
    setTrialText,
    availableGroups,
  } = props;

  const [uploading, setUploading] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoUploadTimeLeft, setVideoUploadTimeLeft] = useState(0);
  const [videoAlreadyUploaded, setVideoAlreadyUploaded] = useState(0);
  const [videoUpload, setVideoUpload] = useState<any>();
  const [videoFileSize, setVideoFileSize] = useState<string>("");
  const [uploadedFileName, setUploadedFileName] = useState("undefined");
  const [moduleDurationNew, setModuleDurationNew] = useState<string[]>([]);
  const [taskQuizDurationArray, setTaskQuizDurationArray] = useState<string[]>(
    []
  );

  const [uploadingArray, setUploadingArray] = useState<boolean[]>([false]);
  const [videoProgressArray, setVideoProgressArray] = useState([0]);
  const [videoUploadTimeLeftArray, setVideoUploadTimeLeftArray] = useState([0]);
  const [videoAlreadyUploadedArray, setVideoAlreadyUploadedArray] = useState([
    0,
  ]);

  console.log(videoFileSize, uploadingArray);

  const [navColorSet, setNavColorSet] = useState([
    "[#4856DD]",
    "neutral-400",
    "neutral-400",
    "neutral-400",
  ]);

  const [showLoading, setShowLoading] = useState(false);
  const [displaySuccessful, setDisplaySucessful] = useState(false);
  const [questionNumber, setQuestionNumber] = useState(0);
  // const [uploadedFile, setUploadedFile] = useState<File>();
  const [saveAndAddAnother, setSaveAndAddAnother] = useState(false);
  const [taskLengthMain, setTaskLengthMain] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState("");
  const [displayAlert, setDisplayAlert] = useState(false);

  console.log(taskLengthMain);

  const resetFocus = (index2: number) => {
    setNavColorSet(
      navColorSet.map((x, index) => {
        if (index === index2) {
          return "[#4856DD]";
        }
        return "neutral-400";
      })
    );
  };

  const loadNextPage = (index: number) => {
    resetFocus(index);
  };

  const navClick = (index: number) => {
    setPageIndex(index);
    resetFocus(index);
    if (pageIndex < 1 && taskIsWithModule) {
      setTrialText(
        <span>
          You’re on a Starter Plan, you can only create{" "}
          <span className="font-bold">TWO (2)</span> Task
        </span>
      );
    } else {
      setTrialText(
        <span>
          You’re on a Starter Plan, you can only create{" "}
          <span className="font-bold">TWO (3)</span> Modules
        </span>
      );
    }
  };

  useEffect(() => {
    resetFocus(1);
    setEstimatedTime(
      `${
        localStorage.getItem("course-duration") === null ||
        localStorage.getItem("course-duration") === undefined
          ? ""
          : localStorage.getItem("course-duration")
      }`
    );
  }, []);

  const [allQuestions, setAllQuestions] = useState<QuestionArray[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuestionArray[]>([]);
  // state for create objective component///////
  const [taskTitle, setTaskTitle] = useState("");
  const [taskPosition, setTaskPosition] = useState("");
  const [taskDuration, setTaskDuration] = useState("");

  const [showOnGoingUploadModal, setShowOnGoingUploadModal] = useState(false);

  // state for Add content component ////
  const [contentTitle, setContentTitle] = useState("");
  const [contentUrl, setContentUrl] = useState("");
  const [contentType, setContentType] = useState("");
  const [contentPosition4Module, setContentPosition4Module] = useState("");
  const [contentDuration4Module, setContentDuration4Module] = useState("");

  const [contentTitleIsEmpty] = useState(false);
  const [contentUrlIsEmpty, setContentUrlIsEmpty] = useState(false);
  // const [contentTypeIsEmpty, setContentTypeIsEmpty] = useState(false);
  const [contentPositionIsEmpty] = useState(false);
  // const [contentDurationIsEmpty] = useState(false);

  // state for add quiz component/////// title duration passmark coinreward
  const [quizTitle, setQuizTitle] = useState("");
  const [quizDuration, setQuizDuration] = useState("");
  const [quizPassMark, setQuizPassMark] = useState("");
  const [quizDurationIsEmpty] = useState(false);
  const [quizPassMarkIsEmpty] = useState(false);

  const [quizAdded, setQuizAdded] = useState(false);
  const [moduleObject, setModuleObject] = useState<ModuleObjectType[]>([]);

  const [displayCancel, setDisplayCancel] = useState(false);

  const [titleError, setTitleError] = useState("");
  const [positionError, setPositionError] = useState("");

  console.log(titleError, positionError);

  const [currentModuleQuestions, setCurrentModuleQuestions] = useState<
    QuestionArray[]
  >([]);
  const [finalSaveState, setFinalSaveState] = useState(false);
  const [courseFinalDetail, setCourseFinalDetail] = useState({});
  const [courseFinalOtherDetail, setCourseFinalOtherDetail] = useState<{
    taskType: string;
    hasModule: string;
    hasQuiz: string;
  }>();
  const [showExtraAddTask, setShowExtraAddTask] = useState(false);

  console.log(contentUrlIsEmpty, quizTitle);

  const resetErrorState = () => {
    setPositionError("");
    setContentUrlIsEmpty(false);
  };

  const handleCloseProcess = () => {
    setDisplaySucessful(false);
  };

  const checkFields = (index: number) => {
    let fieldState = false;
    if (index === 0) {
      if (taskTitle === "") {
        fieldState = false;
      } else if (taskPosition === "") {
        fieldState = false;
      } else if (taskDuration === "") {
        fieldState = false;
      } else {
        fieldState = true;
      }
    }
    return fieldState;
  };

  const resetValues = () => {
    updateDisplayedCourses();
    setAllQuestions([]);
    setTaskTitle("");
    setTaskPosition("");
    setTaskDuration("");

    setContentTitle("");
    setContentUrl("");
    setContentType("");

    setContentPosition4Module("");
    setContentDuration4Module("00:00:00");
    setTaskQuizDurationArray([]);

    setQuizTitle("");
    setQuizDuration("");
    setQuizPassMark("");

    setPageIndex(0);
    navClick(0);
    setCurrentModuleQuestions([]);
    setQuizQuestions([]);
    setAllQuestions([]);
    setModuleObject([]);
    // setUploadedFile(undefined);
    setVideoUpload(undefined);
    localStorage.setItem("currentAction", "restart");
    localStorage.setItem("create-course", "stage-1");
    setQuizAdded(false);
  };

  const cancelProcess = () => {
    //  if (taskTitle === "" && taskDuration==="") {
    //   Router.push("/admin-portal/course-library/all-courses");
    // } else {
    //   setDisplayAlert(true);
    // }

    if (videoUpload === undefined || videoUpload === null) {
      setDisplayAlert(true);
    } else if (quizAdded && quizPassMark !== "") {
      setDisplayAlert(true);
    } else {
      localStorage.removeItem("module-title");
      localStorage.removeItem("module-position");
      localStorage.removeItem("module-duration");
      localStorage.removeItem("taskSize");
      localStorage.removeItem("course-preference");
      localStorage.removeItem("course-group");

      Router.push("/admin-portal/course-library/course/course-modules");
    }
  };

  const cancelAction = () => {
    resetValues();
    navClick(0);
    setDisplayCancel(false);

    returnToCourseList();
  };

  const [moduleFiles, setModuleFiles] = useState<any[]>([]);
  const [moduleMainLength, setModuleMainLength] = useState(0);

  const [disableButtonState, setDisableButtonState] = useState(true);
  const updateEnableSave = () => {
    setDisableButtonState(true);

    if (
      taskIsWithModule &&
      quizAdded &&
      quizPassMark !== "" &&
      quizDuration !== "" &&
      videoUpload !== undefined
    ) {
      setDisableButtonState(false);
    } else if (
      quizAdded &&
      quizPassMark !== "" &&
      quizDuration !== "" &&
      videoUpload !== undefined
    ) {
      setDisableButtonState(false);
    }
  };

  const addAnotherModuleAction = () => {
    if (
      moduleMainLength >= 1 &&
      session?.user.user.token.token.userData.data[0].user.is_trial_account ===
        true
    ) {
      setDisplayUpgradeModal(true);
    } else {
      console.log("ADD ANOTHERRRRR", videoUpload);

      setDisplayUpgradeModal(false);
      setModuleFiles([...moduleFiles, videoUpload]);
      setModuleMainLength(moduleMainLength + 1);

      setModuleDurationNew((prev) => [
        ...prev,
        `${localStorage.getItem("currentDuration")}`,
      ]);

      if (quizAdded) {
        setTaskQuizDurationArray((prev) => [
          ...prev,
          `${localStorage.getItem("tempDuration")}`,
        ]);
      }

      setModuleObject((prev) => [
        ...prev,
        {
          groupId: moduleObject.length + 1,
          moduleDetails: {
            title: contentTitle,
            // position: Number(contentPosition4Module),
            position: Number(moduleMainLength + 1),
            duration: contentDuration4Module,
            url: contentUrl,
            content_type: contentType,
          },

          hasQuiz: {
            state: quizAdded,
          },
          quizDetail: {
            quizDuration: quizDuration,
            quizPassMark: quizPassMark,
          },
          quizQuestion: currentModuleQuestions,
        },
      ]);
      setVideoUpload(undefined);
    }
  };

  const checkTaskTitle = () => {
    const searchedTask =
      availableTask.filter(
        (task: { title: string; course_detail: number }) =>
          task.title === taskTitle &&
          task.course_detail ===
            (Number(localStorage.getItem("courselibrary-course_id")) ||
              Number(localStorage.getItem("editCourseId"))) // Number(localStorage.getItem("courseId"))
      ).length > 0;
    return searchedTask;
  };
  const checkTaskPosition = () => {
    const searchedPosition =
      availableTask.filter(
        (task: { position: number; course_detail: number }) =>
          task.position === Number(taskPosition) &&
          task.course_detail ===
            (Number(localStorage.getItem("courselibrary-course_id")) ||
              Number(localStorage.getItem("editCourseId"))) // Number(localStorage.getItem("courseId"))
      ).length > 0;
    return searchedPosition;
  };

  const finalSave = (addAnother: boolean) => {
    const startTime = Date.now();
    if (taskIsWithModule) {
      if (
        moduleMainLength >= 2 &&
        session?.user.user.token.token.userData.data[0].user
          .is_trial_account === true
      ) {
        setDisplayUpgradeModal(true);
      } else {
        setDisplayUpgradeModal(false);
        // setShowLoading(true);

        setUploading(true);
        setShowOnGoingUploadModal(true);

        createTaskByCourseId(
          `${localStorage.getItem("module-title")}`,
          Number(localStorage.getItem("module-position")),
          `${localStorage.getItem("newTotalModuleDuration")}`,
          taskIsWithModule,
          Number(localStorage.getItem("courselibrary-course_id")) ||
            Number(localStorage.getItem("editCourseId")),
          userDetails.userToken,
          userDetails.tenant_id,
          // moduleFiles[0],
          userDetails.tenent,
          session?.user.user.token.token.email
        ).then((createTaskResponse) => {
          const mainCourse = createTaskResponse.data.course;
          const taskIdMain = createTaskResponse.data.task.id;
          localStorage.setItem(
            "taskSize",
            `${Number(localStorage.getItem("taskSize")) + 1}`
          );

          if (moduleMainLength === 0) {
            console.log("MODULE LENTH IS ===== 0");

            addNewModuleAndQuestions(
              userDetails.userToken,
              taskIdMain,
              Number(localStorage.getItem("courselibrary-course_id")) ||
                Number(localStorage.getItem("editCourseId")),
              contentTitle,
              Number(contentPosition4Module),
              contentDuration4Module,
              taskIsWithModule,
              contentUrl,
              `${videoUpload?.type}`,
              quizAdded,
              contentTitle,
              quizDuration,
              quizPassMark,
              currentModuleQuestions,
              userDetails.tenant_id,
              userDetails.tenent,
              session?.user.user.token.token.email,
              `${videoUpload?.size}`,
              `${videoUpload?.name}`
            ).then(async (taskResponse) => {
              //   setShowLoading(false);

              if (addAnother) {
                localStorage.setItem("currentAction", "restart");

                setUploadingArray((prev) => {
                  const updated = [...prev]; // clone previous state
                  updated[0] = true; // update specific index
                  return updated;
                });

                await axios
                  .put(
                    taskResponse[0].data.content_presigned_url,
                    videoUpload,
                    {
                      headers: {
                        "Content-Type": videoUpload?.type.includes("video")
                          ? videoUpload?.type
                          : "application/pdf",
                        "Content-Disposition": "inline",
                      },

                      onUploadProgress: (progressEvent) => {
                        const percentCompleted = Math.round(
                          (progressEvent.loaded * 100) /
                            (progressEvent.total || 1)
                        );
                        const fileUploaded: any = processFileSize(
                          progressEvent.loaded
                        );

                        setVideoProgressArray((prev) => {
                          const updated = [...prev]; // clone previous state
                          updated[0] = percentCompleted; // update specific index
                          return updated;
                        });

                        setVideoAlreadyUploadedArray((prev) => {
                          const updated = [...prev]; // clone previous state
                          updated[0] = fileUploaded; // update specific index
                          return updated;
                        });

                        setVideoUploadTimeLeftArray((prev) => {
                          const updated = [...prev]; // clone previous state
                          updated[0] = getUploadTimeLeft(
                            startTime,
                            progressEvent.loaded,
                            progressEvent.total || 1
                          );
                          return updated;
                        });

                        //    console.log("HHHHHHHHHHHHH",videoProgressArray)
                      },
                    }
                  )
                  .then(() => {
                    setUploading(false);
                    setShowOnGoingUploadModal(false);

                    setDisplaySucessful(true);
                    setTimeout(() => {
                      setDisplaySucessful(false);
                      localStorage.removeItem("course-preference");
                      localStorage.removeItem("module-title");
                      // localStorage.removeItem("module-duration");
                      localStorage.removeItem("module-position");
                      localStorage.removeItem("saveNAdTask");
                      Router.push(
                        "/admin-portal/course-library/create-course/module-preference"
                      );
                    }, 1300);
                  });
              } else {
                localStorage.removeItem("course-preference");
                localStorage.removeItem("module-title");
                // localStorage.removeItem("module-duration");
                localStorage.removeItem("module-position");
                localStorage.removeItem("saveNAdTask");

                localStorage.setItem("currentAction", "restart");
                setCourseFinalDetail(mainCourse);
                setCourseFinalOtherDetail({
                  taskType: taskIsWithModule
                    ? "Module with Task"
                    : "Module Only",
                  hasModule: taskIsWithModule ? "Yes" : "N/A",
                  hasQuiz: quizAdded ? "Yes" : "N/A",
                });
                setFinalSaveState(true);
              }
            });
          } else {
            setUploading(true);
            setShowOnGoingUploadModal(true);
            // setUploadingArray(prev => [...prev, true]);

            let countFlow = 0;
            moduleObject.forEach((moduleInstance, index) => {
              addNewModuleAndQuestions(
                userDetails.userToken,
                taskIdMain,
                Number(localStorage.getItem("courselibrary-course_id")) ||
                  Number(localStorage.getItem("editCourseId")),
                moduleInstance.moduleDetails.title,
                Number(moduleInstance.moduleDetails.position),
                moduleInstance.moduleDetails.duration,
                taskIsWithModule,
                moduleInstance.moduleDetails.url,
                moduleFiles[index]?.type,
                moduleInstance.hasQuiz.state,
                moduleInstance.moduleDetails.title,
                moduleInstance.quizDetail.quizDuration,
                moduleInstance.quizDetail.quizPassMark,
                moduleInstance.quizQuestion,
                userDetails.tenant_id,
                // moduleFiles[index],
                userDetails.tenent,
                session?.user.user.token.token.email,
                `${moduleFiles[index]?.size}`,
                `${moduleFiles[index]?.name}`
              ).then(async (taskResponse) => {
                // console.log(
                //   "TASK RESPONSE>>>>>>>>>>>",
                //   taskResponse,
                //   "/////",
                //   moduleFiles[index]
                // );
                localStorage.setItem("currentAction", "restart");

                setUploadingArray((prev) => {
                  const updated = [...prev]; // clone previous state
                  updated[index] = true; // update specific index
                  return updated;
                });

                await axios
                  .put(
                    taskResponse[0].data.content_presigned_url,
                    moduleFiles[index],
                    {
                      headers: {
                        "Content-Type": moduleFiles[index]?.type.includes(
                          "video"
                        )
                          ? moduleFiles[index]?.type
                          : "application/pdf",
                        "Content-Disposition": "inline",
                      },

                      onUploadProgress: (progressEvent) => {
                        const percentCompleted = Math.round(
                          (progressEvent.loaded * 100) /
                            (progressEvent.total || 1)
                        );
                        const fileUploaded: any = processFileSize(
                          progressEvent.loaded
                        );

                        setVideoProgressArray((prev) => {
                          const updated = [...prev]; // clone previous state
                          updated[index] = percentCompleted; // update specific index
                          return updated;
                        });

                        setVideoAlreadyUploadedArray((prev) => {
                          const updated = [...prev]; // clone previous state
                          updated[index] = fileUploaded; // update specific index
                          return updated;
                        });

                        setVideoUploadTimeLeftArray((prev) => {
                          const updated = [...prev]; // clone previous state
                          updated[index] = getUploadTimeLeft(
                            startTime,
                            progressEvent.loaded,
                            progressEvent.total || 1
                          );
                          return updated;
                        });

                        //    console.log("HHHHHHHHHHHHH",videoProgressArray)
                      },
                    }
                  )
                  .then(() => {
                    countFlow += 1;
                    if (countFlow >= moduleFiles.length) {
                      if (addAnother) {
                        setDisplaySucessful(true);
                        setTimeout(() => {
                          setDisplaySucessful(false);
                          // resetValues();
                          // toggleCoursePageNCreateTaskPage(false);
                          localStorage.removeItem("course-preference");
                          localStorage.removeItem("module-title");
                          localStorage.removeItem("module-duration");
                          localStorage.removeItem("module-position");
                          localStorage.removeItem("saveNAdTask");
                          Router.push(
                            {
                              pathname:
                                "/admin-portal/course-library/create-course/module-preference",
                            },
                            "/admin-portal/course-library/create-course/module-preference"
                          );
                        }, 1300);
                      } else {
                        // const allHundred = videoProgressArray.every(value => value === 100);

                        // if(allHundred){

                        setShowOnGoingUploadModal(false);
                        setShowLoading(false);

                        localStorage.removeItem("course-preference");
                        localStorage.removeItem("module-title");
                        localStorage.removeItem("module-duration");
                        localStorage.removeItem("module-position");
                        localStorage.removeItem("saveNAdTask");

                        localStorage.setItem("currentAction", "restart");
                        setCourseFinalDetail(mainCourse);
                        setCourseFinalOtherDetail({
                          taskType: taskIsWithModule
                            ? "Module with Task"
                            : "Module Only",
                          hasModule: taskIsWithModule ? "Yes" : "N/A",
                          hasQuiz: quizAdded ? "Yes" : "N/A",
                        });
                        setFinalSaveState(true);
                      }
                    }
                  });
              });
            });
          }
        });
      }
    } else if (
      moduleMainLength >= 2 &&
      session?.user.user.token.token.userData.data[0].user.is_trial_account ===
        true
    ) {
      setDisplayUpgradeModal(true);
    } else {
      setUploading(true);
      setShowOnGoingUploadModal(true);

      addNewTask(
        userDetails.userToken,
        Number(localStorage.getItem("courselibrary-course_id")) ||
          Number(localStorage.getItem("editCourseId")),
        `${localStorage.getItem("module-title")}`,
        Number(localStorage.getItem("module-position")),
        // `${localStorage.getItem("module-duration")}`,
        contentDuration4Module,
        taskIsWithModule,
        contentUrl,
        videoUpload?.type,
        quizAdded,
        quizDuration,
        quizPassMark,
        quizQuestions,
        userDetails.tenant_id,
        userDetails.tenent,
        session?.user.user.token.token.email,
        videoUpload !== undefined,
        `${videoUpload?.size}`,
        videoUpload?.name
      ).then(async (addTaskresponse) => {
        // setShowLoading(false);
        // setUploading(true);
        localStorage.setItem(
          "taskSize",
          `${Number(localStorage.getItem("taskSize")) + 1}`
        );

        const presignedUrl = quizAdded
          ? addTaskresponse.result[0].data.content_presigned_url
          : addTaskresponse[0].data.content_presigned_url;

        await axios
          .put(presignedUrl, videoUpload, {
            headers: {
              "Content-Type": videoUpload?.type.includes("video")
                ? videoUpload?.type
                : "application/pdf",
              "Content-Disposition": "inline",
            },

            onUploadProgress: (progressEvent) => {
              const percentCompleted = Math.round(
                (progressEvent.loaded * 100) / (progressEvent.total || 1)
              );
              //  console.log("????????????",progressEvent.loaded,"MMMMMMMM",progressEvent.total,"VVVVVVVV",progressEvent.progress)
              const fileUploaded: any = processFileSize(progressEvent.loaded);
              setVideoAlreadyUploaded(fileUploaded);
              setVideoProgress(percentCompleted);
              setVideoUploadTimeLeft(
                getUploadTimeLeft(
                  startTime,
                  progressEvent.loaded,
                  progressEvent.total || 1
                )
              );
            },
          })
          .then(() => {
            //  console.log("MODULE ONLY RESPOONSE", uploadResponses);

            setUploading(false);
            setShowOnGoingUploadModal(false);

            setShowLoading(false);

            if (addAnother) {
              console.log(
                "TESTING VALUES.....",
                `${localStorage.getItem("newCourseDuration")}`
              );

              updateCourseDuration(
                Number(localStorage.getItem("courselibrary-course_id")) ||
                  Number(localStorage.getItem("editCourseId")),
                `${localStorage.getItem("newCourseDuration")}`,
                userDetails.userToken
              ).then(() => {
                setDisplaySucessful(true);
                setTimeout(() => {
                  setDisplaySucessful(false);

                  localStorage.removeItem("course-preference");
                  localStorage.removeItem("module-title");
                  localStorage.removeItem("module-duration");
                  localStorage.removeItem("module-position");
                  localStorage.removeItem("saveNAdTask");
                  Router.push(
                    {
                      pathname:
                        "/admin-portal/course-library/create-course/module-preference",
                    },
                    "/admin-portal/course-library/create-course/module-preference"
                  );
                }, 1300);
              });
            } else {
              const successDetails = quizAdded
                ? addTaskresponse.result[0]?.data.course_details
                : addTaskresponse[0]?.data.course_details;

              setCourseFinalDetail(successDetails);
              setCourseFinalOtherDetail({
                taskType: taskIsWithModule ? "Module with Task" : "Module Only",
                hasModule: taskIsWithModule ? "Yes" : "N/A",
                hasQuiz: quizAdded ? "Yes" : "N/A",
              });
              setFinalSaveState(true);
            }
          });
      });
    }
  };

  /* eslint-disable */
  const handleSaveVideo = async (event: any) => {
    event?.preventDefault();
    finalSave;
  };
  /* eslint-enable */

  function getTaskLength() {
    return availableTask.filter(
      (task: { position: number; course_detail: number }) =>
        task.course_detail ===
          Number(localStorage.getItem("courselibrary-course_id")) ||
        Number(localStorage.getItem("editCourseId"))
    ).length;
  }

  useEffect(() => {
    setTaskLengthMain(getTaskLength());
    setTaskPosition(`${localStorage.getItem("module-position")}`);

    // console.log("LLLLLLLL",getTaskLength())
  }, [getTaskLength()]);

  const [displayCourseSettings, setDisplayCourseSettings] = useState(false);

  const closeSettingModal = () => {
    setDisplayCourseSettings(false);
  };

  const showFinalProcess = (courseDuration: string) => {
    setShowLoading(true);
    publishCourse(
      Number(localStorage.getItem("courselibrary-course_id")) ||
        Number(localStorage.getItem("editCourseId")),
      `${localStorage.getItem("course-group")}`,
      courseDuration,
      userDetails.userToken
    ).then(() => {
      finalSave(saveAndAddAnother);
    });
  };

  const closeAlert = () => {
    setDisplayAlert(false);
    Router.replace("/admin-portal/course-library/all-courses");
  };

  const continueEditing = () => {
    setDisplayAlert(false);
  };

  return (
    <div className={styles.frame}>
      <form onSubmit={handleSaveVideo}>
        {showOnGoingUploadModal && (
          <Modal
            isOpen={showOnGoingUploadModal}
            onClose={() => {
              setShowOnGoingUploadModal(false);
            }}
          >
            <div className="py-8 space-y-12">
              <div className="w-full flex place-content-center">
                <Image src={Loading} width={106} height={106} alt="loading" />
              </div>
              <div className="space-y-6">
                <div className="w-full flex flex-col gap-y-2 max-h-[200px] overflow-y-auto">
                  {taskIsWithModule === false
                    ? videoUpload && (
                        <SelectedFile
                          uploading={uploading}
                          handleDelete={() => {}}
                          progress={videoProgress}
                          timeLeft={videoUploadTimeLeft}
                          showCancelButton={false}
                          showTitle={false}
                          fileName={videoUpload.name}
                          type={videoUpload.type}
                          alreadyUploaded={videoAlreadyUploaded}
                          totalToUpload={""}
                          fileSize={processFileSize(videoUpload.size)}
                          handleClick={() => {}}
                          handleFileChange={() => {}}
                        />
                      )
                    : moduleFiles
                    ? moduleFiles.map((uploadedItem, index) => (
                        <SelectedFile
                          // uploading={uploadingArray[index]}
                          uploading
                          handleDelete={() => {}}
                          progress={videoProgressArray[index]}
                          timeLeft={videoUploadTimeLeftArray[index]}
                          showCancelButton={false}
                          showTitle={false}
                          fileName={uploadedItem.name}
                          type={uploadedItem.type}
                          alreadyUploaded={videoAlreadyUploadedArray[index]}
                          totalToUpload={""}
                          fileSize={processFileSize(uploadedItem.size)}
                          handleClick={() => {}}
                          handleFileChange={() => {}}
                        />
                      ))
                    : ""}
                </div>
                <div className="w-full border border-dashed" />
                <div className="text-black600">
                  <div className="font-medium text-lg">
                    While the upload is ongoing...
                  </div>
                  <div className="px-2 font-normal text-base">
                    <div className="flex gap-x-3">
                      <div className="self-center h-1 w-1 rounded-full bg-black600" />
                      <div>
                        You can open a new tab to continue working{" "}
                        <span
                          className="underline text-blue500 cursor-pointer"
                          role="button"
                          tabIndex={0}
                          onKeyDown={() => {}}
                          onClick={() => {
                            window.open(
                              "/admin-portal/course-library/all-courses",
                              "_blank"
                            );
                          }}
                        >
                          Go to your Dashboard
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="px-2 font-normal text-base">
                    <div className="flex gap-x-3">
                      <div className="self-center h-1 w-1 rounded-full bg-black600" />
                      <div>
                        Note that your uploads will continue, we will notify you
                        once uploads are complete.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal>
        )}

        {displayCourseSettings && (
          <PublishCourseSettings
            availableGroups={availableGroups}
            callBack={showFinalProcess}
            closeModal={closeSettingModal}
            estimatedTime={estimatedTime}
            setEstimatedTime={setEstimatedTime}
            isMobile={isMobile}
          />
        )}

        {showLoading && (
          <Backdrop>
            <LoadingState />
          </Backdrop>
        )}

        {finalSaveState && (
          <CourseSavedSuccessfullyModal
            courseFinalDetail={courseFinalDetail}
            courseFinalOtherDetail={courseFinalOtherDetail}
          />
        )}
        {displaySuccessful && (
          <ProcessSuccessfulModal
            closeModal={handleCloseProcess}
            action={"Saved"}
          />
        )}
        {displayCancel && (
          <DeleteModal4LearningJourney
            setShowDeleteModal={setDisplayCancel}
            deleteCallBack={cancelAction}
            action="CancelTaskCreation"
          />
        )}

        {displayAlert && (
          <AlertModal
            closeModal={closeAlert}
            featureTarget="Danger"
            primaryAction={continueEditing}
            title={"Unsaved Module!"}
            message={
              "You haven’t saved this module. Leaving now will discard your progress."
            }
          />
        )}
        <div className="w-full h-full">
          <div className={styles.titleArea}>
            {localStorage.getItem("courseTitle")}
            {/* {localStorage.getItem("module-title")} */}
          </div>
          <div className={styles.navArea}>
            <LearningJourneyObjectiveNavBar
              navColorSet={navColorSet}
              navClick={navClick}
              pageIndex={pageIndex}
              checkFields={checkFields}
              resetErrorState={resetErrorState}
              taskIsWithModule={taskIsWithModule}
            />
          </div>
          <div className={styles.mainPane}>
            {
              <div className="w-full phone:px-2 ">
                <AddContent
                  mode="New"
                  contentTitle={contentTitle}
                  setContentTitle={setContentTitle}
                  setContentType={setContentType}
                  contentPosition4Module={contentPosition4Module}
                  setContentPosition4Module={setContentPosition4Module}
                  //  contentDuration4Module={contentDuration4Module}
                  setContentDuration4Module={setContentDuration4Module}
                  contentTitleIsEmpty={contentTitleIsEmpty}
                  contentPositionIsEmpty={contentPositionIsEmpty}
                  // contentDurationIsEmpty={contentDurationIsEmpty}
                  taskIsWithModule={taskIsWithModule}
                  quizDuration={quizDuration}
                  quizPassMark={quizPassMark}
                  setQuizDuration={setQuizDuration}
                  setQuizPassMark={setQuizPassMark}
                  quizDurationIsEmpty={quizDurationIsEmpty}
                  quizPassMarkIsEmpty={quizPassMarkIsEmpty}
                  setQuizAdded={setQuizAdded}
                  questionNumber={questionNumber}
                  setQuestionNumber={setQuestionNumber}
                  allQuestions={allQuestions}
                  setAllQuestions={setAllQuestions}
                  addAnotherModuleAction={addAnotherModuleAction}
                  moduleObject={moduleObject}
                  setModuleObject={setModuleObject}
                  currentModuleQuestions={currentModuleQuestions}
                  setCurrentModuleQuestions={setCurrentModuleQuestions}
                  quizQuestions={quizQuestions}
                  setQuizQuestions={setQuizQuestions}
                  userDetails={userDetails}
                  isMobile={isMobile}
                  moduleFiles={moduleFiles}
                  showExtraAddTask={showExtraAddTask}
                  setShowExtraAddTask={setShowExtraAddTask}
                  updateDiscardChanges={updateEnableSave}
                  uploading={uploading}
                  videoUploadTimeLeft={videoUploadTimeLeft}
                  videoAlreadyUploaded={videoAlreadyUploaded}
                  videoProgress={videoProgress}
                  setVideoFileSize={setVideoFileSize}
                  videoUpload={videoUpload}
                  setVideoUpload={setVideoUpload}
                  uploadedFileName={uploadedFileName}
                  setUploadedFileName={setUploadedFileName}
                />
              </div>
            }

            <div className={styles.buttomArea}>
              <div className=" phone:w-full phone:flex phone:justify-center phone:mr-2 ">
                <Button
                  variant="secondaryRed500"
                  width={isMobile ? "full" : "normal"}
                  onClick={cancelProcess}
                >
                  <p className="py-1 px-4 phone:w-full phone:text-center">
                    Cancel
                  </p>
                </Button>
              </div>
              <div className="flex phone:justify-start phone:flex-col-reverse  items-center phone:w-full">
                {pageIndex !== 0 && (
                  <div className="w-fit phone:w-full  mr-[8px] phone:mt-2 phone:mr-2">
                    <Button
                      variant="secondaryPrimaryTwo500"
                      width={isMobile ? "full" : "normal"}
                      onClick={() => {
                        Router.push(
                          "/admin-portal/course-library/course/course-modules/create-module"
                        );
                      }}
                    >
                      <p className="py-1 px-4 phone:w-full phone:text-center">
                        Back
                      </p>
                    </Button>
                  </div>
                )}

                {pageIndex === 1 && !isMobile && (
                  <div className="w-fit phone:w-full   phone:mt-2 mr-[8px] phone:mr-0">
                    <Button
                      variant="secondaryPrimaryTwo500"
                      width={isMobile ? "full" : "normal"}
                      disabled={
                        pageIndex === 1
                          ? taskIsWithModule
                            ? quizAdded
                              ? disableButtonState
                                ? quizPassMark === "" ||
                                  quizDuration === "" ||
                                  allQuestions.length === 0
                                : allQuestions.length === 0
                              : videoUpload === undefined &&
                                showExtraAddTask === false
                            : quizAdded
                            ? disableButtonState
                              ? quizPassMark === "" ||
                                quizDuration === "" ||
                                quizQuestions.length === 0
                              : quizQuestions.length === 0
                            : videoUpload === undefined
                          : false
                      }
                      onClick={() => {
                        if (taskIsWithModule) {
                          addAnotherModuleAction();

                          const totalQuizuration = addCourseDurations(
                            sumDurations(taskQuizDurationArray),
                            quizAdded
                              ? `${localStorage.getItem("tempDuration")}`
                              : "00:00:00"
                          );

                          let totalDuration = addCourseDurations(
                            sumDurations(moduleDurationNew),
                            `${localStorage.getItem("currentDuration")}`
                          );
                          totalDuration = addCourseDurations(
                            totalDuration,
                            totalQuizuration
                          );
                          localStorage.setItem(
                            "newTotalModuleDuration",
                            totalDuration
                          );
                          if (
                            localStorage.getItem("course-duration") !==
                              undefined &&
                            localStorage.getItem("course-duration") !== "" &&
                            localStorage.getItem("course-duration") !== null
                          ) {
                            totalDuration = addCourseDurations(
                              `${localStorage.getItem("course-duration")}`,
                              totalDuration
                            );
                          }
                          localStorage.setItem(
                            "newCourseDuration",
                            totalDuration
                          );
                        } else {
                          let totalDuration = addCourseDurations(
                            quizAdded
                              ? localStorage.getItem("tempDuration") ||
                                  "00:00:00"
                              : "00:00:00",
                            contentDuration4Module
                          );
                          if (
                            localStorage.getItem("course-duration") !==
                              undefined &&
                            localStorage.getItem("course-duration") !== "" &&
                            localStorage.getItem("course-duration") !== null
                          ) {
                            totalDuration = addCourseDurations(
                              `${localStorage.getItem("course-duration")}`,
                              totalDuration
                            );
                          }
                          localStorage.setItem(
                            "newCourseDuration",
                            totalDuration
                          );
                        }

                        finalSave(true);
                      }}
                    >
                      <p className="py-1 px-4 phone:w-full phone:text-center">
                        Save and Add Another Module
                      </p>
                    </Button>
                  </div>
                )}

                <div className="phone:w-full  phone:mr-2">
                  <Button
                    variant="primaryPrimaryTwo500"
                    width={isMobile ? "full" : "normal"}
                    id="saveTaskButton4Module"
                    disabled={
                      pageIndex === 1
                        ? taskIsWithModule
                          ? quizAdded
                            ? disableButtonState
                              ? quizPassMark === "" ||
                                quizDuration === "" ||
                                allQuestions.length === 0
                              : allQuestions.length === 0
                            : videoUpload === undefined &&
                              showExtraAddTask === false
                          : quizAdded
                          ? disableButtonState
                            ? quizPassMark === "" ||
                              quizDuration === "" ||
                              quizQuestions.length === 0
                            : quizQuestions.length === 0
                          : videoUpload === undefined
                        : false
                    }
                    onClick={() => {
                      if (pageIndex < 1) {
                        setTrialText(
                          <span>
                            You’re on a Starter Plan, you can only create{" "}
                            <span className="font-bold">THREE (3)</span> Modules
                          </span>
                        );
                        if (checkFields(pageIndex)) {
                          if (checkTaskTitle()) {
                            setTitleError("This title already exist");
                          } else if (checkTaskPosition()) {
                            setTitleError("");
                            setPositionError("This position Already exist");
                          } else {
                            setTitleError("");
                            setPositionError("");
                            if (taskIsWithModule) {
                              setTrialText(
                                <span>
                                  You’re on a Starter Plan, you can only create{" "}
                                  <span className="font-bold">TWO (2)</span>{" "}
                                  Task
                                </span>
                              );
                            }

                            loadNextPage(pageIndex + 1);
                            setPageIndex(pageIndex + 1);
                          }
                        }
                      } else if (pageIndex >= 1) {
                        localStorage.setItem("currentAction", "restart");
                        localStorage.setItem("create-course", "stage-1");
                        if (taskIsWithModule && contentTitle !== "") {
                          addAnotherModuleAction();

                          // console.log("kkkkkkkkkkk",moduleDurationNew)
                          const totalQuizuration = addCourseDurations(
                            sumDurations(taskQuizDurationArray),
                            quizAdded
                              ? `${localStorage.getItem("tempDuration")}`
                              : "00:00:00"
                          );

                          let totalDuration = addCourseDurations(
                            sumDurations(moduleDurationNew),
                            `${localStorage.getItem("currentDuration")}`
                          );
                          totalDuration = addCourseDurations(
                            totalDuration,
                            totalQuizuration
                          );
                          localStorage.setItem(
                            "newTotalModuleDuration",
                            totalDuration
                          );
                          if (
                            localStorage.getItem("course-duration") !==
                              undefined &&
                            localStorage.getItem("course-duration") !== "" &&
                            localStorage.getItem("course-duration") !== null
                          ) {
                            totalDuration = addCourseDurations(
                              `${localStorage.getItem("course-duration")}`,
                              totalDuration
                            );
                          }
                          localStorage.setItem(
                            "newCourseDuration",
                            totalDuration
                          );

                          setDisplayCourseSettings(true);
                        } else {
                          let totalDuration = addCourseDurations(
                            quizAdded
                              ? localStorage.getItem("tempDuration") ||
                                  "00:00:00"
                              : "00:00:00",
                            contentDuration4Module
                          );
                          if (
                            localStorage.getItem("course-duration") !==
                              undefined &&
                            localStorage.getItem("course-duration") !== "" &&
                            localStorage.getItem("course-duration") !== null
                          ) {
                            totalDuration = addCourseDurations(
                              `${localStorage.getItem("course-duration")}`,
                              totalDuration
                            );
                          }
                          localStorage.setItem(
                            "newCourseDuration",
                            totalDuration
                          );

                          setSaveAndAddAnother(false);
                          setDisplayCourseSettings(true);
                          // finalSave(false);
                        }
                      }
                    }}
                  >
                    <p className="px-4 phone:w-full phone:text-center">Save</p>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CreatePageContent;
