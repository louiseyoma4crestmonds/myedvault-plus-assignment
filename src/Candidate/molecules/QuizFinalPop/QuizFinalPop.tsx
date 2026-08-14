import Image from "next/image";
import Link from "next/link";
import Button from "src/Candidate/atoms/Button";
import {
  updateUserCurrentCourse,
  updateUserModuleStatus,
  updateUserTaskStatus,
} from "src/pages/api/course-manager";
import { QuizFinalPopType } from "./QuizFinalPop.type";
import styles from "./QuizFinalPop.module.css";

function QuizFinalPop(props: QuizFinalPopType): JSX.Element {
  const {
    currentQuizScore,
    currentCorrectScore,
    currentWrongScore,
    totalScore,
    setScreenPhase,
    setStage,
    quizTitle,
    questionSize,
    mainPassMark,
    lastObjective,
    currentTask,
    nextTask,
    nextIsModule,
    currentIsModule,
    learningJourney,
    userMainId,
    userMainToken,
    lastCourse,
    nextCourse,
    currentCourse,
    isLastModule,
  } = props;

  console.log("TESTRINg next TASK", totalScore, currentQuizScore);

  function submitStatus() {
    if (lastObjective === true) {
      if (currentIsModule) {
        updateUserModuleStatus(
          currentTask.course_detail_id,
          userMainId,
          currentTask.task_id,
          currentTask.id,
          "COMPLETED",
          userMainToken
        ).then(() => {
          console.log(
            "checking last moddule for last course....",
            isLastModule
          );
          if (isLastModule) {
            updateUserTaskStatus(
              currentTask.user_course_id,
              userMainId,
              currentTask.task_id,
              "COMPLETED",
              userMainToken
            ).then(() => {});
          }

          if (!lastCourse) {
            updateUserCurrentCourse(
              currentCourse.id,
              "COMPLETED",
              userMainToken
            ).then(() => {
              console.log("Ready to update next course", nextCourse);
              // updateUserNextCourse(
              //   nextCourse.id,
              //   nextCourse.course.id,
              //   "IN PROGRESS",
              //   userMainToken
              // ).then(() => {
              //   //     console.log("courseUpdateResponse", courseUpdateResponse);
              // });
            });
          } else {
            updateUserCurrentCourse(
              currentCourse.id,
              "COMPLETED",
              userMainToken
            ).then(() => {});
          }
        });
      } else {
        updateUserTaskStatus(
          currentTask.task.course_detail_id,
          userMainId,
          currentTask.task.id,
          "COMPLETED",
          userMainToken
        ).then(() => {
          if (!lastCourse) {
            updateUserCurrentCourse(
              currentTask.task.user_course_id,
              "COMPLETED",
              userMainToken
            ).then(() => {
              // updateUserNextCourse(
              //   nextCourse.id,
              //   nextCourse.course.id,
              //   "IN PROGRESS",
              //   userMainToken
              // ).then(() => {
              //   //   console.log("courseUpdateResponse", courseUpdateResponse);
              // });
            });
          } else {
            updateUserCurrentCourse(
              currentTask.task.user_course_id,
              "COMPLETED",
              userMainToken
            ).then(() => {});
          }
        });
      }

      setScreenPhase("congratulations");
    } else if (currentIsModule) {
      updateUserModuleStatus(
        currentTask.course_detail_id,
        userMainId,
        currentTask.task_id,
        currentTask.id,
        "COMPLETED",
        userMainToken
      ).then(() => {
        if (isLastModule) {
          console.log("checking last moddule update value....");
          updateUserTaskStatus(
            currentTask.user_course_id,
            userMainId,
            currentTask.task_id,
            "COMPLETED",
            userMainToken
          ).then(() => {});
        }

        if (nextIsModule) {
          updateUserTaskStatus(
            nextTask.user_course_id,
            userMainId,
            nextTask.task_id,
            "IN PROGRESS",
            userMainToken
          ).then(() => {
            updateUserModuleStatus(
              nextTask.course_detail_id,
              userMainId,
              nextTask.task_id,
              nextTask.id,
              "IN PROGRESS",
              userMainToken
            ).then(() => {
              localStorage.setItem("candidateStage", "intro");
              window.location.reload();
              // if (nextTask.module_quiz[0].duration === "") {
              //   // localStorage.setItem("candidateStage", "intro");
              //   window.location.reload();
              // } else {
              //   window.location.reload();
              // }
            });
          });
        } else {
          updateUserTaskStatus(
            currentTask.course_detail_id,
            userMainId,
            currentTask.task_id,
            "COMPLETED",
            userMainToken
          ).then(() => {
            updateUserTaskStatus(
              nextTask.user_course_id,
              userMainId,
              nextTask.id,
              "IN PROGRESS",
              userMainToken
            ).then(() => {
              localStorage.setItem("candidateStage", "intro");

              updateUserTaskStatus(
                currentTask.user_course_id,
                userMainId,
                currentTask.task_id,
                "COMPLETED",
                userMainToken
              ).then(() => {
                window.location.reload();
              });

              // if (
              //   (nextIsModule && nextTask.module_quiz[0].duration === "") ||
              //   (!nextIsModule && nextTask.task_quiz[0].duration === "")
              // ) {
              //   //  localStorage.setItem("candidateStage", "intro");
              //   window.location.reload();
              // } else {
              //   window.location.reload();
              // }
            });
          });
        }
      });
    } else {
      updateUserTaskStatus(
        currentTask.task.user_course_id,
        userMainId,
        currentTask.task.id,
        "COMPLETED",
        userMainToken
      ).then(() => {
        if (nextIsModule) {
          updateUserTaskStatus(
            nextTask.user_course_id,
            userMainId,
            nextTask.task_id,
            "IN PROGRESS",
            userMainToken
          ).then(() => {
            updateUserModuleStatus(
              nextTask.user_course_id,
              userMainId,
              nextTask.task_id,
              nextTask.id,
              "IN PROGRESS",
              userMainToken
            ).then(() => {
              localStorage.setItem("client-taskId", nextTask.task_id);
              localStorage.setItem("candidateStage", "intro");
              window.location.reload();
              // if (nextTask.module_quiz[0].duration === "") {
              //   window.location.reload();
              // } else {
              //   window.location.reload();
              // }
            });
          });
        } else {
          updateUserTaskStatus(
            nextTask.task.user_course_id,
            userMainId,
            nextTask.task.id,
            "IN PROGRESS",
            userMainToken
          ).then(() => {
            localStorage.setItem("client-taskId", nextTask.task.id);
            localStorage.setItem("candidateStage", "intro");
            window.location.reload();
            // if (
            //   (nextIsModule && nextTask.module_quiz.length === 0) ||
            //   (!nextIsModule && nextTask.task.task_quiz.length === 0)
            // ) {
            //   window.location.reload();
            // } else {
            //   window.location.reload();
            // }
          });
        }
      });
    }
  }

  const userFailed = () => {
    setScreenPhase("");
    setStage("intro");
  };

  const finish = () => {
    if (Number(currentQuizScore) < mainPassMark) {
      userFailed();
    } else {
      submitStatus();
    }
  };

  return (
    <div className={styles.frame}>
      <div className={styles.leftPane}>
        <img
          src="/icons/QuizIntroTop.svg"
          alt="quiz intro"
          className={styles.imageStyl1}
        />
        <div className={styles.leftInnerFrame}>
          <Image
            src="/icons/QuizCongratIcon.svg"
            alt="congrat"
            width={300}
            height={300}
          />
        </div>
        <img
          src="/icons/QuizIntroBottom.svg"
          alt="intro"
          className={styles.imageStyl1}
        />
      </div>
      <div className={styles.rightPane}>
        <div className={styles.rightPaneInner}>
          <div className={styles.topArea}>
            {Number(currentQuizScore) < mainPassMark ? (
              <div>
                <div className="w-full mt-4 font-bold text-4xl flex justify-center text-crest-black">
                  Sorry
                </div>
                <div className="w-full flex justify-center font-medium text-xl mt-2 opacity-50">
                  You Failed the quiz
                </div>
              </div>
            ) : (
              <div>
                <div className="w-full flex justify-center">
                  <img
                    src="/icons/CongratulationsFinal.svg"
                    alt="congrat"
                    className="w-46 h-10 mt-4"
                  />
                </div>
                <div className="w-full flex justify-center font-medium text-xl mt-2 opacity-50">
                  You passed the quiz
                </div>
              </div>
            )}
          </div>
          <div className={styles.lineRule} />
          <div className={styles.middleArea}>
            <div className={styles.middleLeft}>
              <div className={styles.textStyle1}>Quiz Summary</div>
              <div className={styles.textStyle2}>{quizTitle}</div>
            </div>
            <div className={styles.middleRight}>
              <Image
                src="/icons/CrestBadge2.svg"
                width={40}
                height={40}
                alt="badge"
              />
            </div>
          </div>
          <div className={styles.middleArea2}>
            <div className={styles.middleArea2Slice}>
              <div className={styles.textStyle3aa} id="currentScore">
                {currentQuizScore}
              </div>
              <div className={styles.textStyle4aa}>Quiz score</div>
            </div>
            <div className={styles.middleArea2SliceB} />
            <div className={`${styles.middleArea2Slice} pl-6 phone:pl-0`}>
              <div className={styles.textStyle3aa}>
                {" "}
                {Number(currentQuizScore) + Number(totalScore)}
              </div>
              <div className={styles.textStyle4aa}>Course score</div>
            </div>
          </div>
          <div className={styles.bottomArea}>
            <div>Out of {questionSize} Questions</div>
            <div className="w-full flex flex-col mt-4 phone:flex-col">
              <div className="w-full">
                <div className="flex flex-row">
                  <Image
                    src="/icons/tickBlue1.svg"
                    alt="tick"
                    width={15}
                    height={15}
                  />
                  <div className="ml-2 text-green-700">
                    You got {currentCorrectScore} correctly
                  </div>
                </div>
                <div className="flex flex-row mt-2">
                  <Image
                    src="/icons/tickRed1.svg"
                    width={15}
                    height={15}
                    alt="tick"
                  />
                  <div className="ml-2 text-red-500">
                    You failed {currentWrongScore}
                  </div>
                </div>
              </div>

              <div className="w-full flex justify-start flex-col mt-6 h-12 pr-6 phone:invisible phone:w-0 phone:h-0 ">
                <Button
                  variant="secondaryPrimaryTwo500"
                  width="full"
                  id="final-finish"
                  onClick={() => {
                    finish();
                  }}
                >
                  {Number(currentQuizScore) < mainPassMark ? (
                    <p id="repeatTest" className="w-full">
                      Try Task Again
                    </p>
                  ) : (
                    <p id="passToNext" className="w-full">
                      {lastObjective === true && learningJourney !== "FIRST"
                        ? "  Finish  "
                        : !currentIsModule
                        ? "Next Module"
                        : isLastModule
                        ? "Next Module"
                        : " Next Task "}
                    </p>
                  )}
                </Button>

                <div className="w-full mt-4 flex justify-center underline text-[#4856DD]  ">
                  <Link href="/candidate/learningJourney">
                    <a>View My Courses</a>
                  </Link>
                </div>
              </div>
              <div className="invisible w-0 h-0 phone:visible phone:mt-4 phone:w-auto flex flex-col">
                <Button
                  variant="secondaryPrimaryTwo500"
                  width="full"
                  onClick={() => {
                    finish();
                    //  closeCongrat();
                  }}
                >
                  {Number(currentQuizScore) < mainPassMark ? (
                    <p className="invisible w-0 h-0 phone:w-full phone:h-auto phone:visible">
                      Try Task Again
                    </p>
                  ) : (
                    <p className="invisible w-0 h-0 phone:w-full phone:h-auto phone:visible">
                      {lastObjective === true && learningJourney !== "FIRST"
                        ? "  Finish  "
                        : " Next Task "}
                    </p>
                  )}
                </Button>

                <div className="w-full mt-4 flex justify-center underline text-[#4856DD]  ">
                  <Link href="/candidate/learningJourney">
                    <a>View My Courses</a>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default QuizFinalPop;
