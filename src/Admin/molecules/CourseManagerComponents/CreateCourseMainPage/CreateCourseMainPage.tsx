import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import LearningJourneyObjectiveNavBar from "@/admin/atoms/LearningJourneyItems/LearningJourneyObjectiveNavBar";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import Backdrop from "@/admin/molecules/Backdrop";
import { ModuleObjectType } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import { UserInterface } from "@/admin/Contexts/context";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import {
  addNewModuleAndQuestions,
  addNewTask,
  createTaskByCourseId,
} from "src/pages/api/course-manager";
import CreateObjective from "../AddTaskDetails";
// import AddContent from "../AddContent";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";
import CourseSavedSuccessfullyModal from "../../CourseSavedSuccessfullyModal";
import { QuestionArray } from "../AddQuestions/AddQuestions.type";
import styles from "./CreateCourseMainPage.module.css";

type AddLearningJourneyObjectivePageProp = {
  isMobile: boolean;
  returnToCourseList: () => void;
  taskIsWithModule: boolean;
  toggleCoursePageNCreateTaskPage: (arg: boolean) => void;
  pageIndex: number;
  setPageIndex: (arg: number) => void;
  userDetails: UserInterface;
  availableTask: any;
  updateDisplayedCourses: () => void;
  setDisplayUpgradeModal: (arg: boolean) => void;
  setTrialText: (arg: any) => void;
};

function CreateCourseMainPage(
  props: AddLearningJourneyObjectivePageProp
): JSX.Element {
  const { data: session } = useSession();

  const {
    isMobile,
    returnToCourseList,
    taskIsWithModule,
    toggleCoursePageNCreateTaskPage,
    pageIndex,
    setPageIndex,
    userDetails,
    availableTask,
    updateDisplayedCourses,
    setDisplayUpgradeModal,
    setTrialText,
  } = props;

  const [navColorSet, setNavColorSet] = useState([
    "[#4856DD]",
    "neutral-400",
    "neutral-400",
    "neutral-400",
  ]);

  const [showLoading, setShowLoading] = useState(false);
  const [displaySuccessful, setDisplaySucessful] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File>();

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

  const [allQuestions, setAllQuestions] = useState<QuestionArray[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuestionArray[]>([]);
  // state for create objective component///////
  const [taskTitle, setTaskTitle] = useState("");
  const [taskPosition, setTaskPosition] = useState("");
  const [taskDuration, setTaskDuration] = useState("");

  const [titleIsEmpty, setTitleIsEmpty] = useState(false);
  const [positionIsEmpty, setPositionIsEmpty] = useState(false);
  const [durationIsEmpty, setDurationIsEmpty] = useState(false);

  // state for Add content component ////
  const [contentTitle, setContentTitle] = useState("");
  const [contentUrl, setContentUrl] = useState("");
  const [contentType, setContentType] = useState("");
  const [contentPosition4Module, setContentPosition4Module] = useState("");
  const [contentDuration4Module, setContentDuration4Module] = useState("");

  // const [contentTitleIsEmpty] = useState(false);
  const [contentUrlIsEmpty, setContentUrlIsEmpty] = useState(false);
  // const [contentTypeIsEmpty, setContentTypeIsEmpty] = useState(false);
  // const [contentPositionIsEmpty] = useState(false);
  // const [contentDurationIsEmpty] = useState(false);

  // state for add quiz component/////// title duration passmark coinreward
  const [quizTitle, setQuizTitle] = useState("");
  const [quizDuration, setQuizDuration] = useState("");
  const [quizPassMark, setQuizPassMark] = useState("");
  // const [quizDurationIsEmpty] = useState(false);
  // const [quizPassMarkIsEmpty] = useState(false);

  const [quizAdded, setQuizAdded] = useState(false);
  const [moduleObject, setModuleObject] = useState<ModuleObjectType[]>([]);

  const [displayCancel, setDisplayCancel] = useState(false);

  const [titleError, setTitleError] = useState("");
  const [positionError, setPositionError] = useState("");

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
  const [showExtraAddTask] = useState(false);

  console.log(contentUrlIsEmpty, quizTitle);

  const resetErrorState = () => {
    setTitleError("");
    setPositionError("");
    setContentUrlIsEmpty(false);
    setTitleIsEmpty(false);
    setPositionIsEmpty(false);
    setDurationIsEmpty(false);
  };

  const handleCloseProcess = () => {
    setDisplaySucessful(false);
  };

  const checkFields = (index: number) => {
    let fieldState = false;
    if (index === 0) {
      if (taskTitle === "") {
        setTitleIsEmpty(true);
        fieldState = false;
      } else if (taskPosition === "") {
        setTitleIsEmpty(false);
        setPositionIsEmpty(true);
        fieldState = false;
      } else if (taskDuration === "") {
        setTitleIsEmpty(false);
        setPositionIsEmpty(false);
        setDurationIsEmpty(true);
        fieldState = false;
      } else {
        setTitleIsEmpty(false);
        setPositionIsEmpty(false);
        setDurationIsEmpty(false);
        fieldState = true;
      }
    }
    // else if (index === 1) {
    // }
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
    setContentDuration4Module("");

    setQuizTitle("");
    setQuizDuration("");
    setQuizPassMark("");

    setPageIndex(0);
    navClick(0);
    setCurrentModuleQuestions([]);
    setQuizQuestions([]);
    setAllQuestions([]);
    setModuleObject([]);
    setUploadedFile(undefined);
    localStorage.setItem("currentAction", "restart");
    localStorage.setItem("create-course", "stage-1");
    setQuizAdded(false);
  };

  const cancelProcess = () => {
    localStorage.setItem("currentAction", "restart");
    localStorage.setItem("create-course", "stage-1");
    setDisplayCancel(true);
  };

  const cancelAction = () => {
    resetValues();
    navClick(0);
    setDisplayCancel(false);

    returnToCourseList();
  };

  const [moduleFiles, setModuleFiles] = useState<any[]>([]);
  const [moduleMainLength, setModuleMainLength] = useState(0);

  const [disableButtonState] = useState(true);
  // const updateEnableSave = () => {
  //   setDisableButtonState(true);

  //   if (
  //     taskIsWithModule &&
  //     quizAdded &&
  //     quizPassMark !== "" &&
  //     quizDuration !== "" &&
  //     uploadedFile !== undefined
  //   ) {
  //     setDisableButtonState(false);
  //   } else if (
  //     quizAdded &&
  //     quizPassMark !== "" &&
  //     quizDuration !== "" &&
  //     uploadedFile !== undefined
  //   ) {
  //     setDisableButtonState(false);
  //   }
  // };

  const addAnotherModuleAction = () => {
    if (
      moduleMainLength >= 1 &&
      session?.user.user.token.token.userData.data[0].user.is_trial_account ===
        true
    ) {
      setDisplayUpgradeModal(true);
    } else {
      setDisplayUpgradeModal(false);
      setModuleFiles([...moduleFiles, uploadedFile]);
      setModuleMainLength(moduleMainLength + 1);
      setModuleObject([
        ...moduleObject,
        {
          groupId: moduleObject.length + 1,
          moduleDetails: {
            title: contentTitle,
            position: Number(contentPosition4Module),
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
      setUploadedFile(undefined);
    }
  };

  const checkTaskTitle = () => {
    const searchedTask =
      availableTask.filter(
        (task: { title: string; course_detail: number }) =>
          task.title === taskTitle &&
          task.course_detail === Number(localStorage.getItem("courseId"))
      ).length > 0;
    return searchedTask;
  };
  const checkTaskPosition = () => {
    const searchedPosition =
      availableTask.filter(
        (task: { position: number; course_detail: number }) =>
          task.position === Number(taskPosition) &&
          task.course_detail === Number(localStorage.getItem("courseId"))
      ).length > 0;
    return searchedPosition;
  };

  const finalSave = (addAnother: boolean) => {
    if (taskIsWithModule) {
      if (
        moduleMainLength >= 2 &&
        session?.user.user.token.token.userData.data[0].user
          .is_trial_account === true
      ) {
        setDisplayUpgradeModal(true);
      } else {
        setDisplayUpgradeModal(false);
        setShowLoading(true);
        createTaskByCourseId(
          taskTitle,
          Number(taskPosition),
          taskDuration,
          taskIsWithModule,
          Number(localStorage.getItem("courseId")),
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
          console.log(
            "moduleFilesmoduleFilesmoduleFilesmoduleFiles",
            moduleFiles
          );
          if (moduleMainLength === 0) {
            addNewModuleAndQuestions(
              userDetails.userToken,
              taskIdMain,
              Number(localStorage.getItem("courseId")),
              contentTitle,
              Number(contentPosition4Module),
              contentDuration4Module,
              taskIsWithModule,
              contentUrl,
              `${uploadedFile?.type}`,
              quizAdded,
              contentTitle,
              quizDuration,
              quizPassMark,
              currentModuleQuestions,
              userDetails.tenant_id,
              // uploadedFile,
              // moduleFiles[0],
              userDetails.tenent,
              session?.user.user.token.token.email,
              `${uploadedFile?.size}`,
              `${uploadedFile?.name}`
            ).then(() => {
              setShowLoading(false);
              if (addAnother) {
                setDisplaySucessful(true);
                setTimeout(() => {
                  setDisplaySucessful(false);
                  resetValues();
                  toggleCoursePageNCreateTaskPage(false);
                }, 1300);
              } else {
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
            moduleObject.forEach((moduleInstance, index) => {
              addNewModuleAndQuestions(
                userDetails.userToken,
                taskIdMain,
                Number(localStorage.getItem("courseId")),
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
              ).then(() => {
                localStorage.setItem("currentAction", "restart");
                if (moduleObject.length === index + 1) {
                  if (contentTitle !== "") {
                    addNewModuleAndQuestions(
                      userDetails.userToken,
                      taskIdMain,
                      Number(localStorage.getItem("courseId")),
                      contentTitle,
                      Number(contentPosition4Module),
                      contentDuration4Module,
                      taskIsWithModule,
                      contentUrl,
                      uploadedFile?.type || "",
                      // moduleFiles[index]?.type,
                      quizAdded,
                      contentTitle,
                      quizDuration,
                      quizPassMark,
                      currentModuleQuestions,
                      userDetails.tenant_id,
                      // uploadedFile,
                      userDetails.tenent,
                      session?.user.user.token.token.email,
                      `${uploadedFile?.size}`,
                      `${uploadedFile?.name}`

                      // `${moduleFiles[index]?.size}`
                    ).then(() => {
                      setShowLoading(false);
                      if (addAnother) {
                        setDisplaySucessful(true);
                        setTimeout(() => {
                          setDisplaySucessful(false);
                          resetValues();
                          toggleCoursePageNCreateTaskPage(false);
                        }, 1300);
                      } else {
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
                    setShowLoading(false);

                    if (addAnother) {
                      setDisplaySucessful(true);
                      setTimeout(() => {
                        setDisplaySucessful(false);
                        resetValues();
                        toggleCoursePageNCreateTaskPage(false);
                      }, 1300);
                    } else {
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
                }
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
      setDisplayUpgradeModal(false);
      setShowLoading(true);
      addNewTask(
        userDetails.userToken,
        Number(localStorage.getItem("courseId")),
        taskTitle,
        Number(taskPosition),
        taskDuration,
        taskIsWithModule,
        contentUrl,
        uploadedFile?.type,
        quizAdded,
        quizDuration,
        quizPassMark,
        quizQuestions,
        userDetails.tenant_id,
        // uploadedFile,
        userDetails.tenent,
        session?.user.user.token.token.email,
        uploadedFile !== undefined,
        `${uploadedFile?.size}`,
        `${uploadedFile?.name}`
      ).then((addTaskresponse) => {
        setShowLoading(false);
        localStorage.setItem(
          "taskSize",
          `${Number(localStorage.getItem("taskSize")) + 1}`
        );
        if (quizAdded) {
          if (
            addTaskresponse?.result[0].data.message ===
            "Content and Quiz created successfully"
          ) {
            localStorage.setItem("currentAction", "restart");
            if (addAnother) {
              setDisplaySucessful(true);
              setTimeout(() => {
                setDisplaySucessful(false);
                resetValues();
                toggleCoursePageNCreateTaskPage(false);
              }, 1300);
            } else {
              setCourseFinalDetail(
                addTaskresponse.result[0].data.course_details
              );
              setCourseFinalOtherDetail({
                taskType: taskIsWithModule ? "Module with Task" : "Module Only",
                hasModule: taskIsWithModule ? "Yes" : "N/A",
                hasQuiz: quizAdded ? "Yes" : "N/A",
              });
              setFinalSaveState(true);
            }
          }
        } else if (
          addTaskresponse[0]?.data.message ===
          "Content and Quiz created successfully"
        ) {
          localStorage.setItem("currentAction", "restart");
          if (addAnother) {
            setDisplaySucessful(true);
            setTimeout(() => {
              setDisplaySucessful(false);
              resetValues();
              toggleCoursePageNCreateTaskPage(false);
            }, 1300);
          } else {
            setCourseFinalDetail(addTaskresponse[0]?.data.course_details);
            setCourseFinalOtherDetail({
              taskType: taskIsWithModule ? "Module with Task" : "Module Only",
              hasModule: taskIsWithModule ? "Yes" : "N/A",
              hasQuiz: quizAdded ? "Yes" : "N/A",
            });
            setFinalSaveState(true);
          }
        }
      });
    }
  };

  function getTaskLength() {
    return availableTask.filter(
      (task: { position: number; course_detail: number }) =>
        task.course_detail === Number(localStorage.getItem("courseId"))
    ).length;
  }

  const [taskLengthMain, setTaskLengthMain] = useState(0);
  useEffect(() => {
    setTaskLengthMain(getTaskLength());
    // console.log("LLLLLLLL",getTaskLength())
  }, [getTaskLength()]);

  return (
    <div className={styles.frame}>
      {showLoading && (
        <Backdrop>
          <LoadingState />
        </Backdrop>
      )}

      {finalSaveState && (
        <CourseSavedSuccessfullyModal
          // closeModal={setFinalSaveState}
          // toggleCoursePageNCreateTaskPage={toggleCoursePageNCreateTaskPage}
          // resetValues={resetValues}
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

      <div className="w-full h-full">
        <div className={styles.titleArea}>
          {localStorage.getItem("courseTitle")}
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
              {pageIndex === 0 ? (
                <CreateObjective
                  mode="New"
                  taskTitle={taskTitle}
                  setTaskTitle={setTaskTitle}
                  taskPosition={taskPosition}
                  setTaskPosition={setTaskPosition}
                  taskDuration={taskDuration}
                  setTaskDuration={setTaskDuration}
                  titleIsEmpty={titleIsEmpty}
                  positionIsEmpty={positionIsEmpty}
                  durationIsEmpty={durationIsEmpty}
                  titleError={titleError}
                  positionError={positionError}
                  taskLength={taskLengthMain}
                  // taskLength={availableTask.length}
                />
              ) : pageIndex === 1 ? (
                <div>f</div>
              ) : null}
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
                      if (pageIndex > 0) {
                        loadNextPage(pageIndex - 1);
                        setPageIndex(pageIndex - 1);
                      }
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
                            : uploadedFile === undefined &&
                              showExtraAddTask === false
                          : quizAdded
                          ? disableButtonState
                            ? quizPassMark === "" ||
                              quizDuration === "" ||
                              quizQuestions.length === 0
                            : quizQuestions.length === 0
                          : uploadedFile === undefined
                        : false
                    }
                    onClick={() => {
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
                          : uploadedFile === undefined &&
                            showExtraAddTask === false
                        : quizAdded
                        ? disableButtonState
                          ? quizPassMark === "" ||
                            quizDuration === "" ||
                            quizQuestions.length === 0
                          : quizQuestions.length === 0
                        : uploadedFile === undefined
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
                                <span className="font-bold">TWO (2)</span> Task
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
                        finalSave(false);
                      } else {
                        finalSave(false);
                      }
                    }
                  }}
                >
                  <p className="w-full phone:text-center">
                    {pageIndex === 0 ? (
                      taskIsWithModule ? (
                        "Next: Add Task & Content"
                      ) : (
                        "Next: Add Content "
                      )
                    ) : pageIndex >= 1 ? (
                      <p className="px-4 phone:w-full phone:text-center">
                        Save
                      </p>
                    ) : null}
                  </p>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateCourseMainPage;
