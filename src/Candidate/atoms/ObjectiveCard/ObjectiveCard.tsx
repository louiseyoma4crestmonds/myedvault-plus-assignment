// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
import Router from "next/router";
import Image from "next/image";
// import { getVideoBySource } from "src/pages/api/videoLibrary";
// import { getLearningContent } from "src/pages/api/learningObjectives";
import emojiLock from "public/icons/emojiLock.svg";
import {
  updateUserCourseStatus,
  updateUserTaskStatus,
} from "src/pages/api/course-manager";
import Button from "../Buttons";
import ObjectiveCardSummary from "../ObjectiveCardSummary";
import { ObjectiveCardProps } from "./ObjectiveCard.types";
import styles from "./ObjectiveCard.module.css";

function ObjectiveCard(props: ObjectiveCardProps) {
  // const { data: session } = useSession();

  const {
    title,
    index,
    score,
    attempts,
    duration,
    status,
    currentTask,
    // userTasks,
    setShowModal,
    setModalValue,
    gotoLearningPage,
    blinkState,
    isMobile,
    courseStarted,
    userToken,
    userMainId,
  } = props;

  // console.log("?????????", currentTask);

  // const [borderSwitch, setBorderSwitch] = useState("border-[#C2C2C2]");

  const startCourse = () => {
    updateUserCourseStatus(
      currentTask.data.task.user_course_id,
      userMainId,
      "IN PROGRESS",
      userToken
    ).then(() => {
      updateUserTaskStatus(
        currentTask.data.task.user_course_id,
        userMainId,
        currentTask.data.task.id,
        "IN PROGRESS",
        userToken
      ).then(() => {
        gotoLearningPage(currentTask.data.task.id);
      });
    });
  };

  const handleClick = () => {
    if (status === "NOT STARTED") {
      if (courseStarted > 0) {
        setShowModal(true);
        setModalValue("Objective Locked");
      } else {
        startCourse();
      }
    } else if (status === "COMPLETED") {
      console.log("complete");
    } else {
      //   setBorderSwitch("border-[#C2C2C2]");
      gotoLearningPage(currentTask.data.task.id);
    }
  };

  // useEffect(() => {
  //   if (status === "IN PROGRESS" && blinkState === true) {
  // //    setBorderSwitch("border-[#FF0000] border-solid animate-pulse");
  //   } else {
  //     setBorderSwitch("border-[#C2C2C2]");
  //   }
  // }, [blinkState]);

  return (
    <div
      className={`${styles.objectiveCardFrame} ${
        status === "IN PROGRESS" && blinkState === true
          ? styles.blinkBorder
          : styles.normalBorder
      }  `}
      onClick={handleClick}
      onKeyDown={() => {}}
      role="button"
      tabIndex={0}
      id={`task-only-button${index}`}
    >
      <input type="hidden" value={courseStarted} id="trace-course-started" />
      <div className="space-y-2 phone:space-y-2 animate-none ">
        <div className={styles.objectiveCardDiv}>
          <span className="text-[#7B7B7B]"> {index} - </span>{" "}
          <span>{title} </span>
        </div>
        <div className="text-[#9D9D9D] text-sm  pl-5 flex gap-2 items-center phone:text-[11px] phone:pl-1 ">
          <Image
            src="/icons/Circle.svg"
            width={10}
            height={10}
            alt="duration"
          />
          <span className="text-[#7B7B7B] phone:text-[14px]">
            Module duration: {duration}{" "}
          </span>
        </div>
        <div className="ml-5 phone:ml-2">
          <ObjectiveCardSummary
            score={score}
            attempts={attempts}
            hasQuiz={currentTask.data.task.task_quiz.length > 0}
          />{" "}
        </div>
      </div>
      <div
        className={`flex items-center gap-5 phone:gap-2 phone:mt-2 phone:w-full ${
          status === "Upgrade to Premium" ? "-mr-[32px] " : ""
        } phone:${status === "Upgrade to Premium" ? "mr-0" : ""} `}
        id={"button" + index}
      >
        {status === "COMPLETED" ? (
          <div className="flex gap-3 w-full ">
            <div className="phone:w-1/2">
              <Button variant="completeInactive" width="full">
                <span className="p-2 px-4"> Completed</span>
                <input
                  type="hidden"
                  value="Completed"
                  id="statusinnerCheckValue"
                />
              </Button>
            </div>
            <div
              className="p-2 phone:px-4 phone:w-1/2 bg-red500 flex items-center text-white rounded-md"
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
              id={`status-button${index}`}
              onClick={() => {
                if (currentTask.data.task.has_children) {
                  localStorage.setItem(
                    "content-detail",
                    `true,${currentTask.data.task.id}`
                  );
                } else {
                  localStorage.setItem(
                    "content-detail",
                    `false,${currentTask.data.task.id}`
                  );
                }

                Router.push(
                  {
                    pathname: "/candidate/learning-revision-page",
                    query: {
                      taskId: "",
                    },
                  },
                  "/candidate/learninig-revision-page"
                );
                //  gotoLearningPage(currentTask.data.task.id);
              }}
            >
              <span>Watch Video</span>
              <img
                src="/icons/right.svg"
                className="w-4 h-4 ml-2"
                alt="arrow"
              />
            </div>
          </div>
        ) : status === "IN PROGRESS" ? (
          isMobile ? (
            <Button
              variant="secondaryRed500"
              width={isMobile ? "full" : "normal"}
              id={`status-button${index}`}
            >
              In progress
            </Button>
          ) : (
            <Button variant="inprogress" id={`status-button${index}`}>
              In progress
              <input
                type="hidden"
                value="In progress"
                id="statusinnerCheckValue"
              />
            </Button>
          )
        ) : status === "NOT STARTED" ? (
          <Button
            status={status}
            variant="start2"
            image={index === 1 && courseStarted < 1 ? "" : emojiLock}
            id={`status-button${index}`}
          >
            {" "}
            Start{" "}
            <input type="hidden" value="Start" id="statusinnerCheckValue" />
          </Button>
        ) : status === "retry" ? (
          <Button variant="retry" id={`status-button${index}`}>
            Retry
            <input type="hidden" value="Retry" id="statusinnerCheckValue" />
          </Button>
        ) : status === "Upgrade to Premium" ? (
          <Button variant="flexible" id={`status-button${index}`}>
            {" "}
            Upgrade to Premium{" "}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export default ObjectiveCard;
