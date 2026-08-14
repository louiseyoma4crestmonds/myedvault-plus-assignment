import Image from "next/image";
import { useState, useEffect } from "react";
import classnames from "classnames";
import Router from "next/router";
import { getModuleContent } from "src/pages/api/learningObjectives";
import { getVideoBySource } from "src/pages/api/videoLibrary";
import {
  updateUserCourseStatus,
  updateUserModuleStatus,
  updateUserTaskStatus,
} from "src/pages/api/course-manager";
import SecondObjCard from "../SecondObjCard";
import { SecondObjFrameProps } from "./SecondObjFrame.types";
import styles from "./SecondObjFrame.module.css";
import ObjectiveCardForSecondModule from "../ObjectiveCardForSecondModule";

function SecondObjFrame(props: SecondObjFrameProps) {
  const {
    title,
    isMobile,
    email,
    index,
    status,
    hasChildren,
    duration,
    objectiveId,
    userToken,
    score,
    attempt,
    setShowModal,
    setModalValue,
    blinkState2,
    lastObjective,
    module,
    courseStarted,
    userMainId,
  } = props;

  console.log(">>>>>>>>>>>>>", score, status, "<<<<<<<<<", blinkState2);

  console.log(objectiveId, attempt);

  const [showDropdown, setShowDropdown] = useState(false);
  // const [currentTask, setCurrentTask] = useState<any>();

  const startCourse = (currentTask: any, selectedTaskId: any) => {
    updateUserCourseStatus(
      currentTask.user_course_id,
      userMainId,
      "IN PROGRESS",
      userToken
    ).then(() => {
      updateUserTaskStatus(
        currentTask.user_course_id,
        userMainId,
        currentTask.task_id,
        "IN PROGRESS",
        userToken
      ).then(() => {
        updateUserModuleStatus(
          currentTask.user_course_id,
          userMainId,
          currentTask.task_id,
          currentTask.id,
          "IN PROGRESS",
          userToken
        ).then(() => {
          localStorage.setItem("client-taskId", `${selectedTaskId}`);
          Router.push(
            {
              pathname: "/candidate/quiz-intropage/quiz-background",
              query: {},
            },
            "/candidate/quiz-intropage/quiz-background"
          );
        });
      });
    });
  };

  const clickObjectiveCallBack = (
    objectiveStatus: string,
    selectedTaskId: number,
    objectives22: any
  ) => {
    //   setCurrentTask(objectives22)

    if (objectiveStatus === "COMPLETED" && lastObjective === false) {
      setModalValue("Objective Completed");
      // setShowModal(true);  We do not want to show this modal anymore because we want to go to the video library here
    } else if (objectiveStatus === "COMPLETED" && lastObjective === true) {
      setModalValue("Last Obj");
      // setShowModal(true);   We do not want to show this modal anymore because we want to go to the video library here
    } else if (objectiveStatus === "NOT STARTED") {
      if (courseStarted > 0) {
        setModalValue("Objective Locked");
        setShowModal(true);
      } else {
        startCourse(objectives22, selectedTaskId);
      }
    } else {
      localStorage.setItem("client-taskId", `${selectedTaskId}`);
      Router.push(
        {
          pathname: "/candidate/quiz-intropage/quiz-background",
          query: {},
        },
        "/candidate/quiz-intropage/quiz-background"
      );
    }
  };

  const handleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  // const [borderSwitch2, setBorderSwitch2] = useState("border-[#C2C2C2]");

  const [mainTotalScore, setMainTotalScore] = useState(0);
  useEffect(() => {
    if (status === "IN PROGRESS" && blinkState2 === true) {
      //    setBorderSwitch2("border-[#FF0000] border-solid ");

      console.log("inner test done");
      if (showDropdown === false) {
        handleDropdown();
      }
    }
    // else {
    //   setBorderSwitch2("border-[#C2C2C2]");
    // }

    let tScore = 0;
    module.forEach((moduleDetail: any) => {
      tScore = moduleDetail.score + tScore;
    });
    setMainTotalScore(tScore);
  }, [blinkState2]);

  const gotoVideoOnVideoLibrary = (moduleId: number) => {
    if (userToken !== undefined && email !== undefined) {
      // Retrieve learning content that matches the module Id
      getModuleContent(userToken, moduleId).then((response: any) => {
        // Confirm that content is video
        if (response.data.content.content_type.toLowerCase() === "video") {
          // Retrive video for video library that has the same source value like that in the content
          getVideoBySource(
            email,
            userToken,
            response.data.content.content_url
          ).then((contentResponse: any) => {
            // Navigate user to the video play page on the video library
            Router.push({
              pathname: `/video-play/${contentResponse.data.data[0].id}`,
            });
          });
        }
      });
    }
  };

  return (
    <div
      className={`${styles.secondFrameContainer} ${
        status === "IN PROGRESS" && blinkState2 === true
          ? styles.blinkBorder
          : styles.normalBorder
      } `}
    >
      <div
        className={styles.secondFrameDiv}
        onClick={handleDropdown}
        onKeyDown={() => {}}
        role="button"
        tabIndex={0}
      >
        <div className={styles.secondFrameTitle}>
          <span className="text-[#7B7B7B]"> {index} - </span>{" "}
          <span> {title} </span>{" "}
          {status === "COMPLETED" ? (
            <Image
              src="/icons/tickCircle.svg"
              width={14}
              height={14}
              alt="tick"
            />
          ) : status === "IN PROGRESS" ? (
            // <div >
            <span className={styles.secondObjProgress}>In progress</span>
          ) : /* </div> */
          status === "NOT STARTED" ? (
            <Image
              src="/icons/Start.svg"
              width={isMobile ? "13" : "22"}
              height={isMobile ? "13" : "22"}
              alt="start"
            />
          ) : null}
        </div>

        <div>
          <svg
            className={classnames({
              [styles.secondObjFrameToggle]: true,
              [styles.secondObjFrameToggleOpen]: showDropdown,
            })}
            aria-hidden="true"
            width="18"
            height="9"
            viewBox="0 0 18 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            id={`module-drop-down${index}`}
          >
            <path
              d="M16.8888 0.950012L10.3687 7.47001C9.59875 8.24001 8.33875 8.24001 7.56875 7.47001L1.04875 0.950012"
              stroke="#434343"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>{" "}
        </div>
      </div>
      <div className="text-[#9D9D9D] text-sm font-medium pl-6 flex gap-2 items-center mt-2 phone:text-[11px] phone:pl-5 ">
        <Image src="/icons/Circle.svg" width={10} height={10} alt="duration" />
        <span className="text-[#7B7B7B] phone:text-[14px]">
          Module duration: {duration}{" "}
        </span>
      </div>
      {showDropdown ? (
        <div className="hidden" />
      ) : (
        <div className="mt-2">
          <ObjectiveCardForSecondModule score={mainTotalScore + ""} />
        </div>
      )}

      <div>
        <input type="hidden" value={courseStarted} id="trace-course-started" />
        {showDropdown &&
          (hasChildren ? (
            module?.length > 0 ? (
              module.map((objectives: any, index2: number) => (
                <div
                  className="mb-2 mt-3 cursor-pointer"
                  onClick={() => {
                    if (
                      objectives.progress_status.toLowerCase() === "completed"
                    ) {
                      gotoVideoOnVideoLibrary(objectives.id);
                    } else {
                      clickObjectiveCallBack(
                        objectives.progress_status,
                        objectives.task_id,
                        objectives
                      );
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={() => {}}
                >
                  <SecondObjCard
                    title={objectives.title}
                    timeForQuiz={objectives.duration}
                    status={objectives.progress_status}
                    score={objectives.score}
                    attempt={objectives.attempt}
                    clickObjectiveCallBack={clickObjectiveCallBack}
                    blinkState2={blinkState2}
                    objectiveId={objectives.task_id}
                    objectives={objectives}
                    isMobile={isMobile}
                    buttonIndex={index2}
                    courseStarted={courseStarted}
                  />
                </div>
              ))
            ) : null
          ) : (
            <div className="mt-3">
              test
              {/* <SecondObjCard
                title={title}
                timeForQuiz={duration}
                status={status}
                score={score + ""}
                attempt={attempt + ""}
                clickObjectiveCallBack={clickObjectiveCallBack}
                blinkState2={blinkState2}
                objectiveId={}
              /> */}
            </div>
          ))}
      </div>
    </div>
  );
}

export default SecondObjFrame;
