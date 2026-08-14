import { useEffect, useState } from "react";
import Router from "next/router";
import SecondObjFrame from "src/Candidate/atoms/SecondObjFrame";
import ObjectiveCard from "src/Candidate/atoms/ObjectiveCard";
import ProgressBarHorizontal from "src/Candidate/atoms/ProgressBarHorizontal";

import styles from "./LearningJourneyObjectivePage.module.css";

type LearningJourneyProps = {
  userObjectives: any;
  UserData: any;
  setShowModal: (arg: boolean) => void;
  setModalValue: (arg: string) => void;
  showRetry: string;
  blinkState: boolean;
  blinkState2: boolean;
  isMobile: boolean;
  lastObjective: boolean;
  userMainId: number;
};

function LearningJourneyObjectivePage(
  props: LearningJourneyProps
): JSX.Element {
  const {
    userObjectives,
    UserData,
    setShowModal,
    setModalValue,
    showRetry,
    blinkState,
    blinkState2,
    isMobile,
    lastObjective,
    userMainId,
  } = props;

  const [completedObjected, setCompletedObjective] = useState(0);
  const [courseStarted, setCourseStarted] = useState(0);

  console.log(
    "CHECKING USER DATA",
    blinkState,
    userObjectives,
    "/////",
    blinkState2
  );

  console.log(showRetry);

  useEffect(() => {
    setCompletedObjective(
      userObjectives.filter(
        (objective: any) => objective.data.task.progress_status === "COMPLETED"
      ).length
    );
    setCourseStarted(
      userObjectives.filter(
        (objective: any) =>
          objective.data.task.progress_status === "IN PROGRESS"
      ).length
    );
  }, []);

  const gotoLearningPage = (selectedTaskId: number) => {
    localStorage.setItem("client-taskId", `${selectedTaskId}`);
    Router.push(
      {
        pathname: "/candidate/quiz-intropage/quiz-background",
        query: {
          taskId: selectedTaskId,
        },
      },
      "/candidate/quiz-intropage/quiz-background"
    );
  };

  return (
    <div className={styles.frame}>
      <ProgressBarHorizontal
        completedObjective={completedObjected}
        objectiveLegth={userObjectives.length}
      />
      <div className={styles.bodyContent}>
        <input
          type="hidden"
          value={userObjectives.length}
          id="module-objective-length"
        />
        <input
          type="hidden"
          value={`${
            userObjectives[0]?.data?.task?.has_children ? "children-exist" : ""
          }`}
          id="module-has-children"
        />
        {userObjectives.length > 0
          ? userObjectives.map((Objectives: any, index: number) => (
              <div className="py-2">
                {Objectives.data.task.has_children ? (
                  <SecondObjFrame
                    title={Objectives.data.task.title}
                    index={index + 1}
                    status={Objectives.data.task.progress_status}
                    hasChildren={Objectives.data.task.has_children}
                    duration={Objectives.data.task.duration}
                    objectiveId={Objectives.data.task.id}
                    userToken={UserData.token}
                    score={Objectives.data.task.score}
                    attempt={Objectives.data.task.attempts}
                    setShowModal={setShowModal}
                    setModalValue={setModalValue}
                    email={UserData.user.email}
                    blinkState2={blinkState2}
                    isMobile={isMobile}
                    lastObjective={lastObjective}
                    module={Objectives.data.module}
                    courseStarted={courseStarted}
                    userMainId={userMainId}
                  />
                ) : (
                  <ObjectiveCard
                    title={Objectives.data.task.title}
                    index={index + 1}
                    score={Objectives.data.task.score}
                    coins={Objectives.data.task.coin}
                    duration={Objectives.data.task.duration}
                    status={Objectives.data.task.progress_status}
                    attempts={Objectives.data.task.attempt}
                    gotoLearningPage={gotoLearningPage}
                    setShowModal={setShowModal}
                    setModalValue={setModalValue}
                    blinkState={blinkState2}
                    currentTask={Objectives}
                    isMobile={isMobile}
                    courseStarted={courseStarted}
                    userToken={UserData.token}
                    userMainId={userMainId}
                  />
                )}
              </div>
            ))
          : null}
      </div>
    </div>
  );
}

export default LearningJourneyObjectivePage;
