import Router from "next/router";
import { useEffect, useState } from "react";
import Button from "@/admin/atoms/Button";
// import { ModuleObjectType, QuestionArray } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import { UserInterface } from "@/admin/Contexts/context";
import AlertModal from "@/sharedComponents/molecules/AlertModal";

import LoadingState from "@/sharedComponents/atoms/LoadingState";
import LearningJourneyObjectiveNavBar from "@/admin/atoms/CourseLibraryComponents/LearningJourneyObjectiveNavBar";
import { getAllUserGroup } from "src/pages/api/user";
import Backdrop from "../../Backdrop";
import AddModuleDetails from "../AddModuleDetails";
import styles from "./CreateModuleMainPage.module.css";

type AddLearningJourneyObjectivePageProp = {
  isMobile: boolean;
  taskIsWithModule: boolean;
  toggleCoursePageNCreateTaskPage: (arg: boolean) => void;
  pageIndex: number;
  setPageIndex: (arg: number) => void;
  userDetails: UserInterface;
  availableTask: any;
  updateDisplayedCourses: () => void;
  setDisplayUpgradeModal: (arg: boolean) => void;
  setTrialText: (arg: any) => void;
  courseTitle: string;
};

function CreateModuleMainPage(
  props: AddLearningJourneyObjectivePageProp
): JSX.Element {
  //  const { data: session } = useSession();

  const {
    isMobile,
    taskIsWithModule,
    toggleCoursePageNCreateTaskPage,
    pageIndex,
    setPageIndex,
    userDetails,
    availableTask,
    updateDisplayedCourses,
    setDisplayUpgradeModal,
    setTrialText,
    courseTitle,
  } = props;

  const [navColorSet, setNavColorSet] = useState([
    "[#4856DD]",
    "neutral-400",
    "neutral-400",
    "neutral-400",
  ]);

  console.log(
    toggleCoursePageNCreateTaskPage,
    updateDisplayedCourses,
    setDisplayUpgradeModal
  );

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
  const [displayAlert, setDisplayAlert] = useState(false);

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

  const [taskTitle, setTaskTitle] = useState("");
  const [taskPosition, setTaskPosition] = useState("");

  const [titleIsEmpty, setTitleIsEmpty] = useState(false);

  const [titleError, setTitleError] = useState("");

  const [pageReady, setPageReady] = useState(false);

  console.log("@@@@@@@@@@@", availableTask);

  const resetErrorState = () => {
    setTitleError("");
    setTitleIsEmpty(false);
  };

  const checkFields = (index: number) => {
    let fieldState = false;
    if (index === 0) {
      if (taskTitle === "") {
        setTitleIsEmpty(true);
        fieldState = false;
      } else if (taskPosition === "") {
        setTitleIsEmpty(false);
        fieldState = false;
      } else {
        setTitleIsEmpty(false);
        fieldState = true;
      }
    }
    return fieldState;
  };

  const cancelProcess = () => {
    setDisplayAlert(true);
  };

  const checkTaskTitle = () => {
    const searchedTask =
      availableTask.filter(
        (task: { title: string; course_detail: number }) =>
          task.title === taskTitle
      ).length > 0;
    return searchedTask;
  };

  function getTaskLength() {
    return availableTask.filter(
      (task: { position: number; course_detail: number }) =>
        task.course_detail ===
          Number(localStorage.getItem("courselibrary-course_id")) ||
        Number(localStorage.getItem("editCourseId"))
    ).length;
  }

  const [taskLengthMain, setTaskLengthMain] = useState(0);
  useEffect(() => {
    setTaskLengthMain(getTaskLength());
  }, [getTaskLength()]);

  const [availableGroups, setAvailableGroups] = useState([]);
  console.log(availableGroups);

  useEffect(() => {
    getAllUserGroup(userDetails.userToken).then((response) => {
      setAvailableGroups(response?.data?.groups);
    });

    if (
      localStorage.getItem("module-title") !== undefined &&
      localStorage.getItem("module-title") !== null
    ) {
      setTaskTitle(`${localStorage.getItem("module-title")}`);
      setTaskPosition(`${localStorage.getItem("module-position")}`);
      setPageReady(true);
    } else {
      setTaskTitle("");
      setPageReady(true);
      setTaskPosition(getTaskLength() < 1 ? "1" : `${getTaskLength() + 1}`);
      localStorage.setItem(
        "module-position",
        getTaskLength() < 1 ? "1" : `${getTaskLength() + 1}`
      );
    }
  }, []);

  const closeAlert = () => {
    setDisplayAlert(false);
    Router.replace("/admin-portal/course-library/all-courses");
  };

  const continueEditing = () => {
    setDisplayAlert(false);
  };

  if (pageReady) {
    return (
      <div className={styles.frame}>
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
          <div className={styles.titleArea}>{courseTitle}</div>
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
                <AddModuleDetails
                  mode="New"
                  taskTitle={taskTitle}
                  setTaskTitle={setTaskTitle}
                  taskPosition={taskPosition}
                  titleIsEmpty={titleIsEmpty}
                  titleError={titleError}
                  taskLength={taskLengthMain}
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
                <div className="phone:w-full  phone:mr-2">
                  <Button
                    variant="primaryPrimaryTwo500"
                    width={isMobile ? "full" : "normal"}
                    id="saveTaskButton4Module"
                    // disabled={taskTitle === "" && taskDuration===initialTaskDuration}
                    disabled={taskTitle === ""}
                    onClick={() => {
                      if (checkTaskTitle()) {
                        setTitleError("This title already exist");
                      } else {
                        localStorage.setItem("module-title", taskTitle);
                        // localStorage.setItem("module-duration", taskDuration);
                        localStorage.setItem("module-position", taskPosition);

                        if (taskIsWithModule) {
                          Router.push(
                            {
                              pathname:
                                "/admin-portal/course-library/course/course-modules/create-module-with-task",
                            },
                            "/admin-portal/course-library/course/course-modules/create-module-with-task"
                          );
                        } else {
                          Router.push(
                            {
                              pathname:
                                "/admin-portal/course-library/course/course-modules/create-content",
                            },
                            "/admin-portal/course-library/course/course-modules/create-content"
                          );
                        }
                      }
                    }}
                  >
                    <p className="w-full phone:text-center">
                      {taskIsWithModule
                        ? "Next: Add Task & Content"
                        : "Next: Add Content "}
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
  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default CreateModuleMainPage;
