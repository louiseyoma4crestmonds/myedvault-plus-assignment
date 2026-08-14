import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import Button from "@/admin/atoms/Button";

import LearningJourneyNavBar from "@/admin/atoms/LearningJourneyItems/LearningJourneyNavBar";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";

import LoadingState from "@/sharedComponents/atoms/LoadingState";
import {
  deleteSelectedTask,
  updateContentAndQuiz,
  UpdateQuizQuestionMain,
  updateTaskDetail,
} from "src/pages/api/course-manager";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";

import Backdrop from "../../Backdrop";
import CreateObjective from "../AddTaskDetails";
import styles from "./TaskUpdateBackground.module.css";

type TaskUpdateBackgroundProp = {
  isMobile: boolean;
  taskDetail: any;
  quizQuestions: any;
  userDetails: any;
  setQuizQuestions: (arg: []) => void;
  refreshContent: () => void;
  setTrialText: (arg: any) => void;
};

function TaskUpdateBackground(props: TaskUpdateBackgroundProp): JSX.Element {
  const {
    isMobile,
    taskDetail,
    quizQuestions,
    userDetails,
    setQuizQuestions,
    refreshContent,
    setTrialText,
  } = props;
  const { data: session } = useSession();
  console.log(
    "testing task detailrrrrrrrrrrrrr",
    taskDetail,
    setQuizQuestions,
    refreshContent
  );
  const [pageIndex, setPageIndex] = useState(0);

  const [navColorSet, setNavColorSet] = useState([
    "text-[#4856DD] border-b-2 border-b-[#4856DD]  font-medium",
    "text-[#7b7b7b] border-none font-normal",
    "text-[#7b7b7b] border-none font-normal",
    "text-[#7b7b7b] border-none font-normal",
  ]);

  // useEffect(() => {
  //   setComponentTitle("Introduction to Agile");
  // }, []);

  const resetFocus = (index2: number) => {
    setNavColorSet(
      navColorSet.map((x, index) => {
        if (index === index2) {
          return "text-[#4856DD] border-b-2 border-b-[#4856DD]  font-medium";
        }
        return "text-[#7B7B7B] border-none font-normal";
      })
    );
  };

  // const loadNextPage = (index: number) => {
  //   resetFocus(index);
  // };

  const navClick = (index: number) => {
    setPageIndex(index);
    resetFocus(index);
    if (index === 0) {
      setTrialText(
        <span>
          You’re on a Starter Plan, you can only create{" "}
          <span className="font-bold">THREE (3)</span> Modules
        </span>
      );
    } else {
      setTrialText(
        <span>
          You’re on a Starter Plan, you can only create{" "}
          <span className="font-bold">TWO (2)</span> Tasks
        </span>
      );
    }
  };

  const [uploadedFile, setUploadedFile] = useState<any>(
    taskDetail.taskWithModule === true
      ? {
          name: taskDetail.task_details[0]?.module_content[0]?.title,
          type: taskDetail.task_details[0]?.module_content[0]?.content_type,
          size: taskDetail.task_details[0]?.module_content[0]?.content_size,
        }
      : {
          name: taskDetail.task_details[0]?.content[0]?.title,
          type: taskDetail.task_details[0]?.content[0]?.content_type,
          size: taskDetail.task_details[0]?.content[0]?.content_size,
        }
  );
  const [displaySuccessful, setDisplaySucessful] = useState(false);
  const [taskTitle, setTaskTitle] = useState(
    taskDetail.taskWithModule
      ? taskDetail.task_details[0].task.title
      : taskDetail.task_details[0].task.title
  );

  const [taskTitleInitial, setTaskTitleinitial] = useState(
    taskDetail.taskWithModule
      ? taskDetail.task_details[0].task.title
      : taskDetail.task_details[0].task.title
  );

  const [taskPosition, setTaskPosition] = useState(
    taskDetail.task_details[0].task.position
  );
  const [taskPositionInitial, setTaskPositionInitial] = useState(
    taskDetail.task_details[0].task.position
  );
  const [taskDuration, setTaskDuration] = useState(
    taskDetail.task_details[0].task.duration
  );
  const [taskDurationInitial, setTaskDurationInitial] = useState(
    taskDetail.task_details[0].task.duration
  );
  const [titleIsEmpty] = useState(false);
  const [positionIsEmpty] = useState(false);
  const [durationIsEmpty] = useState(false);

  // const [contentDuration, setContentDuration] = useState("");
  const [contentUrl] = useState("");
  const [contentType] = useState("");

  console.log(contentType);

  // state for add quiz component/////// title duration passmark coinreward
  // const [quizTitle, setQuizTitle] = useState("");
  const [quizDuration, setQuizDuration] = useState(
    taskDetail.taskWithModule
      ? taskDetail.task_details[0]?.module_quiz[0]?.duration === undefined
        ? ""
        : taskDetail.task_details[0]?.module_quiz[0]?.duration
      : taskDetail.task_details[0]?.quiz[0]?.duration === undefined
      ? ""
      : taskDetail.task_details[0]?.quiz[0]?.duration
  );
  const [quizPassMark, setQuizPassMark] = useState(
    taskDetail.taskWithModule
      ? taskDetail.task_details[0]?.module_quiz[0]?.pass_mark === undefined
        ? ""
        : taskDetail.task_details[0]?.module_quiz[0]?.pass_mark
      : taskDetail.task_details[0]?.quiz[0]?.pass_mark === undefined
      ? ""
      : taskDetail.task_details[0]?.quiz[0]?.pass_mark
  );

  const [quizDurationInitial, setQuizDurationInitial] = useState(
    taskDetail.taskWithModule
      ? taskDetail.task_details[0]?.module_quiz[0]?.duration === undefined
        ? ""
        : taskDetail.task_details[0]?.module_quiz[0]?.duration
      : taskDetail.task_details[0]?.quiz[0]?.duration === undefined
      ? ""
      : taskDetail.task_details[0]?.quiz[0]?.duration
  );
  const [quizPassMarkInitial, setQuizPassMarkInitial] = useState(
    taskDetail.taskWithModule
      ? taskDetail.task_details[0]?.module_quiz[0]?.pass_mark === undefined
        ? ""
        : taskDetail.task_details[0]?.module_quiz[0]?.pass_mark
      : taskDetail.task_details[0]?.quiz[0]?.pass_mark === undefined
      ? ""
      : taskDetail.task_details[0]?.quiz[0]?.pass_mark
  );

  console.log(setQuizPassMarkInitial, setQuizDurationInitial);

  // const [quizTitleIsEmpty, setQuizTitleIsEmpty] = useState(false);

  const taskIsWithModule = taskDetail.taskWithModule;
  // const [currentModuleQuestions, setCurrentModuleQuestions] = useState<QuestionArray[]>([])

  const [quizAdded] = useState(false);
  const [displayDelete, setDisplayDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  //  console.log(quizQdded);

  const [titleError] = useState("");
  const [positionError] = useState("");
  const [displayDeleteSuccessful, setDisplayDeleteSuccessful] = useState(false);

  // const resetErrorState = () => {
  //   setTitleError("");
  //   setPositionError("");
  //   setContentUrlIsEmpty(false);
  //   setQuizTitleIsEmpty(false);
  //   setTitleIsEmpty(false);
  //   setPositionIsEmpty(false);
  //   setDurationIsEmpty(false);
  // };
  const handleCloseProcess = () => {
    setDisplaySucessful(false);
    setDisplayDeleteSuccessful(false);
  };

  const [showDiscardChanges, setShowDiscardChanges] = useState(false);
  const checkChanges = () => {
    if (
      taskTitle === taskTitleInitial &&
      taskDuration === taskDurationInitial &&
      taskPosition === taskPositionInitial &&
      quizDurationInitial === quizDuration &&
      quizPassMarkInitial === quizPassMark &&
      (taskDetail.taskWithModule === true
        ? uploadedFile.name ===
          taskDetail.task_details[0]?.module_content[0]?.title
        : uploadedFile.name === taskDetail.task_details[0]?.content[0]?.title)
    ) {
      setShowDiscardChanges(false);
    } else {
      setShowDiscardChanges(true);
    }
  };

  const updateInitialValues = () => {
    setTaskTitleinitial(taskTitle);
    setTaskDurationInitial(taskDuration);
    setTaskPositionInitial(taskPosition);
    setQuizPassMarkInitial(quizPassMark);
    setQuizDurationInitial(quizDuration);
  };

  const resetInitials = () => {
    setTaskTitle(taskTitleInitial);
    setTaskDuration(taskDurationInitial);
    setTaskPosition(taskPositionInitial);

    setQuizPassMark(
      quizPassMarkInitial === undefined ? "" : quizPassMarkInitial
    );
    setQuizDuration(
      quizDurationInitial === undefined ? "" : quizDurationInitial
    );

    setUploadedFile(
      taskDetail.taskWithModule === true
        ? {
            name: taskDetail.task_details[0]?.module_content[0].title,
            type: taskDetail.task_details[0]?.module_content[0].content_type,
            size: taskDetail.task_details[0]?.module_content[0].content_size,
          }
        : {
            name: taskDetail.task_details[0]?.content[0].title,
            type: taskDetail.task_details[0]?.content[0].content_type,
            size: taskDetail.task_details[0]?.content[0].content_size,
          }
    );

    setShowDiscardChanges(false);
  };

  useEffect(() => {
    checkChanges();
  }, [uploadedFile]);

  const deleteAction = () => {
    setDisplayDelete(false);
    setIsLoading(true);
    deleteSelectedTask(
      taskDetail.task_details[0].task.id,
      userDetails.tenant_id,
      userDetails.userToken
    ).then((deleteTaskResonse) => {
      setIsLoading(false);
      if (deleteTaskResonse.data.message === "task deleted successfully") {
        setDisplayDeleteSuccessful(true);

        setTimeout(() => {
          setDisplayDeleteSuccessful(false);
          Router.push(
            {
              pathname: "/admin-portal/course-manager/task-list",
            },
            "/admin-portal/course-manager/task-list"
          );
        }, 1300);
      }
    });
  };

  const swictchPage = () => {
    setShowDiscardChanges(false);
    // if(pageIndex === 1){
    Router.push(
      {
        pathname: "/admin-portal/course-manager/task-list",
      },
      "/admin-portal/course-manager/task-list"
    );
    // }
  };

  const saveChanges = () => {
    console.log("NEW QUIZ DETAILS", quizDuration, " ", quizPassMark);
    setIsLoading(true);
    if (taskIsWithModule) {
      updateTaskDetail(
        taskDetail.task_details[0].task.id,
        taskTitle,
        taskPosition,
        taskDuration,
        userDetails.userToken
      ).then((taskDetailResponse) => {
        //  console.log("task update.........",taskDetailResponse)
        if (taskDetailResponse.data.message === "Task Updated Successfully") {
          // refreshContent()
          setIsLoading(false);
          setDisplaySucessful(true);
          setTimeout(() => {
            setDisplaySucessful(false);
            swictchPage();
          }, 1300);
        }
      });
    } else {
      updateTaskDetail(
        taskDetail.task_details[0].task.id,
        taskTitle,
        taskPosition,
        taskDuration,
        userDetails.userToken
      ).then(() => {
        updateInitialValues();

        //    console.log("uploadedFile>>>>>>",Object.entries(uploadedFile).length)

        updateContentAndQuiz(
          taskDetail.task_details[0].task.id,
          taskTitle,
          contentUrl,
          uploadedFile.type,
          // Object.entries(uploadedFile).length==3?uploadedFile.type:uploadedFile,
          uploadedFile.size,
          taskDuration,
          quizDuration,
          quizPassMark,
          userDetails.userToken,
          quizAdded,
          // uploadedFile,
          !(Object.entries(uploadedFile).length === 3),
          // uploadedFile !== undefined,
          userDetails.tenent,
          userDetails.tenant_id,
          session?.user.user.token.token.email,
          uploadedFile.name
        ).then((contentResponse) => {
          //   console.log("ggggggggggg",contentResponse)
          if (quizAdded) {
            UpdateQuizQuestionMain(
              userDetails.userToken,
              quizQuestions,
              contentResponse.data.data.id,
              taskDetail.task_details[0].task.id
            ).then(() => {
              if (
                contentResponse.data.message ===
                "Content and Task Updated Successfully"
              ) {
                setIsLoading(false);
                setDisplaySucessful(true);
                setTimeout(() => {
                  setDisplaySucessful(false);
                  swictchPage();
                }, 1300);
              }
            });
          } else {
            setIsLoading(false);
            setDisplaySucessful(true);
            setTimeout(() => {
              setDisplaySucessful(false);
              swictchPage();
            }, 1300);
          }
        });
      });
    }
  };

  return (
    <div className={styles.frame}>
      {isLoading && (
        <Backdrop>
          <LoadingState />
        </Backdrop>
      )}

      {displaySuccessful && (
        <ProcessSuccessfulModal
          closeModal={handleCloseProcess}
          action={"Saved"}
        />
      )}
      {displayDeleteSuccessful && (
        <ProcessSuccessfulModal
          closeModal={handleCloseProcess}
          action={"Deleted"}
        />
      )}
      {displayDelete && (
        <DeleteModal4LearningJourney
          setShowDeleteModal={setDisplayDelete}
          deleteCallBack={deleteAction}
          action="DeleteTaskCreation"
        />
      )}

      <div className={styles.mainPane}>
        <div className="w-full h-full">
          <div className="w-full mb-2">
            <Button
              variant="secondaryPrimaryTwo500"
              width={isMobile ? "full" : "normal"}
              onClick={() => {
                Router.replace("/admin-portal/course-manager/task-list");
              }}
            >
              <span className="flex items center gap-x-2">
                <img src="/icons/arrow-left.svg" alt="arrow" />
                Back to Module List
              </span>
            </Button>
          </div>
          <div className={styles.titleArea}>
            <div className="text-[#3c3c3c] text-2xl phone:text-[18px] font-bold">
              {taskDetail.task_details[0].task.title}
            </div>
          </div>
          <div className={styles.courseNavArea}>
            <LearningJourneyNavBar
              navColorSet={navColorSet}
              navClick={navClick}
              hasChildren={taskDetail.task_details[0].task.has_children}
            />
          </div>

          <div className="pb-10">
            {
              <div className="w-full mt-4 phone:px-2">
                {pageIndex === 0 ? (
                  <CreateObjective
                    mode="Edit"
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
                    updateDiscardChanges={checkChanges}
                  />
                ) : pageIndex === 1 ? (
                  <div>2</div>
                ) : // <AddContent
                //   mode="Edit"
                //   contentTitle={contentTitle}
                //   setContentTitle={setContentTitle}
                //   setContentType={setContentType}
                //   contentPosition4Module={contentPosition4Module}
                //   setContentPosition4Module={setContentPosition4Module}
                //   contentDuration4Module={contentDuration4Module}
                //   setContentDuration4Module={setContentDuration4Module}
                //   contentTitleIsEmpty={contentTitleIsEmpty}
                //   contentPositionIsEmpty={contentPositionIsEmpty}
                //   contentDurationIsEmpty={contentDurationIsEmpty}
                //   taskIsWithModule={taskIsWithModule}
                //   questionNumber={questionNumber}
                //   setQuestionNumber={setQuestionNumber}
                //   allQuestions={allQuestions}
                //   setAllQuestions={setAllQuestions}
                //   quizDuration={quizDuration}
                //   quizPassMark={quizPassMark}
                //   setQuizDuration={setQuizDuration}
                //   setQuizPassMark={setQuizPassMark}
                //   quizDurationIsEmpty={quizDurationIsEmpty}
                //   quizPassMarkIsEmpty={quizPassMarkIsEmpty}
                //   setQuizAdded={setQuizAdded}
                //   // addAnotherModuleAction={addAnotherModuleAction}
                //   moduleObject={moduleObject}
                //   currentModuleQuestions={currentModuleQuestions}
                //   setCurrentModuleQuestions={setCurrentModuleQuestions}
                //   taskDetail={taskDetail}
                //   quizQuestions={quizQuestions}
                //   setQuizQuestions={setQuizQuestions}
                //   userDetails={userDetails}
                //   setUploadedFile={setUploadedFile}
                //   uploadedFile={uploadedFile}
                //   setModuleObject={setModuleObject}
                //   refreshContent={refreshContent}
                //   quizAdded={quizAdded}
                //   isMobile={isMobile}
                //   updateDiscardChanges={checkChanges}
                //   setShowDiscardChanges={setShowDiscardChanges}
                // />
                null}
              </div>
            }

            <div className={styles.buttomArea}>
              <div className="phone:w-full phone:mt-2">
                <Button
                  variant="secondaryRed500"
                  width={isMobile ? "full" : "normal"}
                  onClick={() => {
                    setDisplayDelete(true);
                  }}
                >
                  <p className="py-1 w-full">Delete</p>
                </Button>
              </div>
              <div className="flex phone:flex-col-reverse   items-center phone:w-full">
                <div className="w-fit phone:w-full phone:mt-2 mr-[8px] phone:mr-0">
                  {showDiscardChanges && (
                    <Button
                      variant="secondaryPrimaryTwo500"
                      width={isMobile ? "full" : "normal"}
                      onClick={() => {
                        //  if (pageIndex === 0) {
                        resetInitials();
                        //  }

                        // resetValues()
                        // toggleCoursePageNCreateTaskPage(false)
                      }}
                    >
                      <p className="py-1 w-full">Discard Changes</p>
                    </Button>
                  )}
                </div>

                <Button
                  variant="primaryPrimaryTwo500"
                  width={isMobile ? "full" : "normal"}
                  disabled={!showDiscardChanges}
                  onClick={() => {
                    saveChanges();
                  }}
                  id="save-changes-button"
                >
                  <p className="px-2 w-full">Save Changes</p>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskUpdateBackground;
