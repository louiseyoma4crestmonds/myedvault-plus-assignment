import { useEffect, useState } from "react";
import Router from "next/router";
import Button from "@/admin/atoms/Button";

import LearningJourneyNavBar from "@/admin/atoms/LearningJourneyItems/LearningJourneyNavBar";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import {
  deleteSelectedTask,
  updateTaskDetail,
} from "src/pages/api/course-manager";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";

import Backdrop from "../../Backdrop";
import AddModuleDetails from "../AddModuleDetails";
import styles from "./ModuleUpdateBackground.module.css";

type TaskUpdateBackgroundProp = {
  isMobile: boolean;
  taskDetail: any;
  userDetails: any;
  setTrialText: (arg: any) => void;
};

function ModuleUpdateBackground(props: TaskUpdateBackgroundProp): JSX.Element {
  const { isMobile, taskDetail, userDetails, setTrialText } = props;

  // console.log("testing task detailrrrrrrrrrrrrr", taskDetail)

  const [navColorSet, setNavColorSet] = useState([
    "text-[#4856DD] border-b-2 border-b-[#4856DD]  font-medium",
    "text-[#7b7b7b] border-none font-normal",
    "text-[#7b7b7b] border-none font-normal",
    "text-[#7b7b7b] border-none font-normal",
  ]);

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

  const navClick = (index: number) => {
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
  // const [durationIsEmpty] = useState(false);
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

  const taskIsWithModule = taskDetail.taskWithModule;
  const [displayDelete, setDisplayDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [titleError] = useState("");
  const [displayDeleteSuccessful, setDisplayDeleteSuccessful] = useState(false);
  const handleCloseProcess = () => {
    setDisplaySucessful(false);
    setDisplayDeleteSuccessful(false);
  };

  const [showDiscardChanges, setShowDiscardChanges] = useState(true);

  const checkChanges = () => {
    if (
      taskTitle === taskTitleInitial &&
      taskDuration === taskDurationInitial
      // &&
      // taskPosition === taskPositionInitial &&
      // quizDurationInitial === quizDuration &&
      // quizPassMarkInitial === quizPassMark &&
      // (taskDetail.taskWithModule === true
      //   ? uploadedFile.name ===
      //     taskDetail.task_details[0]?.module_content[0]?.title
      //   : uploadedFile.name === taskDetail.task_details[0]?.content[0]?.title)
    ) {
      setShowDiscardChanges(true);
    } else {
      setShowDiscardChanges(false);
    }
  };

  useEffect(() => {
    checkChanges();
  }, [taskDuration]);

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

    // setUploadedFile(
    //   taskDetail.taskWithModule === true
    //     ? {
    //         name: taskDetail.task_details[0]?.module_content[0].title,
    //         type: taskDetail.task_details[0]?.module_content[0].content_type,
    //         size: taskDetail.task_details[0]?.module_content[0].content_size,
    //       }
    //     : {
    //         name: taskDetail.task_details[0]?.content[0].title,
    //         type: taskDetail.task_details[0]?.content[0].content_type,
    //         size: taskDetail.task_details[0]?.content[0].content_size,
    //       }
    // );

    setShowDiscardChanges(true);
  };

  // useEffect(() => {
  //   checkChanges();
  // }, [uploadedFile]);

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
              pathname: "/admin-portal/course-library/course/course-modules",
            },
            "/admin-portal/course-library/course/course-modules"
          );
        }, 1300);
      }
    });
  };

  // const swictchPage = () => {
  //  // setShowDiscardChanges(false);
  //   // if(pageIndex === 1){
  //   Router.push(
  //     {
  //       pathname: "/admin-portal/course-library/course/course-modules",
  //     },
  //     "/admin-portal/course-library/course/course-modules"
  //   );
  //   // }
  // };

  const saveChanges = () => {
    // console.log("NEW QUIZ DETAILS", quizDuration, " ", quizPassMark);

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
            //  swictchPage();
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

        setIsLoading(false);
        setDisplaySucessful(true);
        setTimeout(() => {
          setDisplaySucessful(false);
          resetInitials();
        }, 1300);

        //    console.log("uploadedFile>>>>>>",Object.entries(uploadedFile).length)

        // updateContentAndQuiz(
        //   taskDetail.task_details[0].task.id,
        //   taskTitle,
        //   contentUrl,
        //   uploadedFile.type,
        //   // Object.entries(uploadedFile).length==3?uploadedFile.type:uploadedFile,
        //   uploadedFile.size,
        //   quizDuration,
        //   quizPassMark,
        //   userDetails.userToken,
        //   quizAdded,
        //   uploadedFile,
        //   !(Object.entries(uploadedFile).length === 3),
        //   // uploadedFile !== undefined,
        //   userDetails.tenent,
        //   userDetails.tenant_id,
        //   session?.user.user.token.token.email
        // ).then((contentResponse) => {
        //   //   console.log("ggggggggggg",contentResponse)
        //   if (quizAdded) {
        //     UpdateQuizQuestionMain(
        //       userDetails.userToken,
        //       quizQuestions,
        //       contentResponse.data.data.id,
        //       taskDetail.task_details[0].task.id
        //     ).then(() => {
        //       if (
        //         contentResponse.data.message ===
        //         "Content and Task Updated Successfully"
        //       ) {
        //         setIsLoading(false);
        //         setDisplaySucessful(true);
        //         setTimeout(() => {
        //           setDisplaySucessful(false);
        //           swictchPage();
        //         }, 1300);
        //       }
        //     });
        //   } else {
        //     setIsLoading(false);
        //     setDisplaySucessful(true);
        //     setTimeout(() => {
        //       setDisplaySucessful(false);
        //       swictchPage();
        //     }, 1300);
        //   }
        // });
      });
    }
  };

  const updateDiscardChanges = () => {
    checkChanges();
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
          <div className="w-full mb-2 phone:px-2">
            <Button
              variant="secondaryPrimaryTwo500"
              width={"normal"}
              onClick={() => {
                Router.push(
                  "/admin-portal/course-library/course/course-modules"
                );
              }}
            >
              <span className="flex items center gap-x-2">
                <img src="/icons/arrow-left.svg" alt="arrow" />
                Back to Module List
              </span>
            </Button>
          </div>
          <div className={styles.titleArea}>
            <div className="h-full flex item-center text-[#3c3c3c] text-2xl phone:text-[18px] font-bold">
              {taskDetail.task_details[0].task.title}
            </div>
          </div>
          <div className={styles.courseNavArea}>
            <LearningJourneyNavBar
              navColorSet={navColorSet}
              navClick={navClick}
              hasChildren={taskIsWithModule}
              // hasChildren={taskDetail.task_details[0].task.has_children}
            />
          </div>

          <div className="pb-10">
            {
              <div className="w-full mt-4 phone:px-2">
                {/* {pageIndex === 0 ? ( */}
                <AddModuleDetails
                  mode="Edit"
                  taskTitle={taskTitle}
                  setTaskTitle={setTaskTitle}
                  taskPosition={taskPosition}
                  //  setTaskPosition={setTaskPosition}
                  // taskDuration={taskDuration}
                  //  setTaskDuration={setTaskDuration}
                  titleIsEmpty={titleIsEmpty}
                  titleError={titleError}
                  updateDiscardChanges={updateDiscardChanges}
                  taskLength={2}
                />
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
                  {/* {showDiscardChanges && ( */}
                  <Button
                    variant="secondaryPrimaryTwo500"
                    width={isMobile ? "full" : "normal"}
                    disabled={showDiscardChanges}
                    onClick={() => {
                      resetInitials();
                    }}
                  >
                    <p className="py-1 w-full">Discard Changes</p>
                  </Button>
                  {/* )} */}
                </div>

                <Button
                  variant="primaryPrimaryTwo500"
                  width={isMobile ? "full" : "normal"}
                  disabled={showDiscardChanges}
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

export default ModuleUpdateBackground;
