import React, { useState, useEffect } from "react";
import {
  updateUserCurrentCourse,
  updateUserModuleScore,
  updateUserModuleStatus,
  updateUserTaskScore,
  updateUserTaskStatus,
} from "src/pages/api/course-manager";
import Backdrop from "../Backdrop";
import Button from "../../atoms/Button";
import AuthenticationModal from "../AuthenticationModal";
import styles from "./QuizScreen.module.css";
import { QuizScreenType } from "./QuizScreen.type";

interface NewObjectType {
  [key: number]: string;
}

function QuizScreen(props: QuizScreenType): JSX.Element {
  const {
    questiondata,
    duration,
    getResultsValue,
    currentScore,
    currentStatus,
    closeQuiz,
    mainPassMark,
    gameOver,
    setGameOver,
    numberAttempt,
    setShowRetry,
    currentIsModule,
    userMainId,
    userMainToken,
    currentTask,

    lastObjective,
    nextTask,
    nextIsModule,
    lastCourse,
    currentCourse,
    isLastModule,
  } = props;

  const s = 60;
  const [track, setTrack] = useState<number>(0);
  const [track1, setTrack1] = useState<number>(1);
  const [ob, setob] = useState<NewObjectType>({});
  const [minutes, setMinutes] = useState(duration - 1);
  const [seconds, setSeconds] = useState(59);
  const [ques, setQues] = useState(track);
  const [showModal, setShowModal] = useState(false);
  const [popupHeading, setPopupHeading] = useState("");

  const [box1, setBox1] = useState(false);
  const [box2, setBox2] = useState(false);
  const [box3, setBox3] = useState(false);
  const [box4, setBox4] = useState(false);

  const checkRadioButton2 = (boxValue: string) => {
    if (boxValue === "box1") {
      setBox1(true);
      setBox2(false);
      setBox3(false);
      setBox4(false);
    } else if (boxValue === "box2") {
      setBox1(false);
      setBox2(true);
      setBox3(false);
      setBox4(false);
    } else if (boxValue === "box3") {
      setBox1(false);
      setBox2(false);
      setBox3(true);
      setBox4(false);
    } else if (boxValue === "box4") {
      setBox1(false);
      setBox2(false);
      setBox3(false);
      setBox4(true);
    }
  };

  const resetCheckValues = () => {
    setBox1(false);
    setBox2(false);
    setBox3(false);
    setBox4(false);
  };

  function updateTaskAndModuleStatus() {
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
              //  console.log("Ready to update next course", nextCourse);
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
            ).then(() => {});
          } else {
            updateUserCurrentCourse(
              currentTask.task.user_course_id,
              "COMPLETED",
              userMainToken
            ).then(() => {});
          }
        });
      }

      // setScreenPhase("congratulations");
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
              // localStorage.setItem("candidateStage", "intro");
              // window.location.reload();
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
              //  localStorage.setItem("candidateStage", "intro");

              updateUserTaskStatus(
                currentTask.user_course_id,
                userMainId,
                currentTask.task_id,
                "COMPLETED",
                userMainToken
              ).then(() => {
                //  window.location.reload();
              });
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
              // localStorage.setItem("client-taskId", nextTask.task_id);
              // localStorage.setItem("candidateStage", "intro");
              // window.location.reload();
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
            // localStorage.setItem("client-taskId", nextTask.task.id);
            // localStorage.setItem("candidateStage", "intro");
            // window.location.reload();
          });
        }
      });
    }
  }

  const evaluate = (result: any[] | NewObjectType) => {
    let correct = 0;
    let wrong = 0;
    questiondata.forEach((item, index) => {
      if (result[index] === item.correct_option) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });
    const total = questiondata.length;
    const score = Math.round((correct / total) * 100);

    getResultsValue(score, correct, wrong);

    let status = "";

    function submit() {
      const attempts = numberAttempt + 1;
      if (currentIsModule) {
        updateUserModuleScore(
          currentTask.user_course_id,
          currentTask.id,
          currentTask.task_id,
          userMainId,
          status,
          score,
          attempts,
          correct,
          wrong,
          userMainToken
        )
          .then(() => {})
          .catch(() => {});
      } else {
        updateUserTaskScore(
          currentTask.task.user_course_id,
          currentTask.task.id,
          userMainId,
          status,
          score,
          attempts,
          correct,
          wrong,
          userMainToken
        )
          .then(() => {})
          .catch((err) => err);
      }
    }

    if (
      !(currentStatus === "COMPLETED" && score < mainPassMark) ||
      (currentStatus === "COMPLETED" && score < currentScore)
    ) {
      if (score < mainPassMark) {
        status = "IN PROGRESS";
        setShowRetry(true);
        submit();
      } else {
        status = "COMPLETED";

        updateTaskAndModuleStatus();

        submit();
      }
    }
  };

  function displayTimeOut() {
    setGameOver(true);
    setTimeout(() => {
      setGameOver(false);
      closeQuiz();
    }, 3000);
  }

  const closeBackDrop = () => {
    setGameOver(false);
    closeQuiz();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (minutes !== 0 || seconds !== 0) {
        if (seconds === s) {
          setMinutes((prevCounter) => prevCounter - 1);
        }
        if (seconds === 0) {
          setSeconds(s);
          setMinutes((prevCounter) => prevCounter - 1);
        }
        setSeconds((prevCounter) => prevCounter - 1);
      }

      if (minutes === 0 && seconds === 0) {
        displayTimeOut();
        evaluate(ob);
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [seconds]);

  const next = () => {
    setTrack(track + 1);
    setQues(track + 1);
    resetCheckValues();
    if (ob[track + 1] === "option_1") {
      checkRadioButton2("box1");
    } else if (ob[track + 1] === "option_2") {
      checkRadioButton2("box2");
    } else if (ob[track + 1] === "option_3") {
      checkRadioButton2("box3");
    } else if (ob[track + 1] === "option_4") {
      checkRadioButton2("box4");
    }

    setTrack1(track1 + 1);
  };
  const prev = () => {
    if (track > 0) {
      setTrack(track - 1);
      setQues(track - 1);
      resetCheckValues();
      if (ob[track - 1] === "option_1") {
        checkRadioButton2("box1");
      } else if (ob[track - 1] === "option_2") {
        checkRadioButton2("box2");
      } else if (ob[track - 1] === "option_3") {
        checkRadioButton2("box3");
      } else if (ob[track - 1] === "option_4") {
        checkRadioButton2("box4");
      }

      if (track1 > 0) {
        setTrack1(track1 - 1);
      }
    }
  };

  const trackAnswerF = (evt: any, track2: number, op: string) => {
    const newObj: NewObjectType = {};
    newObj[track2] = op;
    setob({
      ...ob,
      ...newObj,
    });
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const getAuthenticationModalMessage = (title: string) => {
    if (title === "Ready to Submit?") {
      return (
        <div>
          <div>Are you sure you want to submit you test now</div>
          <div className="mt-8 flex flex-row gap-x-2 justify-between phone:px-2">
            <Button
              variant="secondaryRed500"
              width="full"
              onClick={() => {
                setShowModal(false);
              }}
            >
              <span className="w-full text-center text-sm">No</span>
            </Button>
            <Button
              variant="primaryOrange500"
              width="full"
              onClick={() => {
                evaluate(ob);

                closeQuiz();
              }}
            >
              <span id="confirmSubmit" className="w-full text-center text-sm">
                Continue
              </span>
            </Button>
          </div>
        </div>
      );
    }
    return <div>Please try again</div>;
  };

  return (
    <div className={styles.frame}>
      <div className={styles.innerFrame}>
        {showModal && (
          <Backdrop>
            <AuthenticationModal
              topHeading={popupHeading}
              closeModal={closeModal}
            >
              {getAuthenticationModalMessage(popupHeading)}
            </AuthenticationModal>
          </Backdrop>
        )}
        {gameOver === true ? (
          <Backdrop closeModal={closeBackDrop}>
            <div className={styles.gameOverFrame}>
              <div className={styles.gameOverFrameInner}>
                <div className={styles.timeUpFrame}>Time Up!</div>
              </div>
            </div>
          </Backdrop>
        ) : null}

        <div className={styles.topArea}>
          <span>Crest Quiz</span>
          <span className={styles.topQuestionArea} id="quizQuestionSize">
            Question {track + 1} of {questiondata.length}
          </span>
        </div>

        <div className={styles.quizAreaOutter}>
          <div className={styles.quizAreaInner}>
            <div className={styles.leftPane}>
              <div className={styles.textStyle1}>Question {track + 1}</div>
              <div className={styles.questionStyle}>
                {questiondata[ques].question}
              </div>
              {/* <div className="mt-4 font-bold text-crest-red-dark">
                Category: {questiondata[ques].category}
              </div> */}
            </div>
            <div className={styles.rightPane}>
              <div className={styles.timerArea}>
                <span className={styles.timeLeft}>Time left</span>
                <div className={styles.timerStyle}>
                  <span className={styles.timer1}>
                    {("0" + minutes).slice(-2)}:{("0" + seconds).slice(-2)}
                  </span>
                  <span className={styles.timer2}>minutes</span>
                </div>
              </div>
              <div className={styles.optionFrame}>
                <div className="w-[80%] phone:w-[90%]">
                  <div
                    className="quizQuestionStyle1"
                    id={questiondata[track].option_is_boolean + ""}
                  />
                  {questiondata[track].option_is_boolean === true ? (
                    <div className={styles.optionFrameInner}>
                      <div
                        className={styles.questionOptionFrame}
                        role="button"
                        id="booleanTrue1"
                        tabIndex={0}
                        onKeyDown={() => {}}
                        onClick={(evt) => {
                          checkRadioButton2("box1");
                          trackAnswerF(evt, track, "option_1");
                        }}
                      >
                        <input
                          type="radio"
                          name="quiz"
                          checked={box1}
                          className="w-[5%] h-5"
                        />
                        <span className="ml-2 w-[95%]">
                          {questiondata[ques].option_1}
                        </span>
                      </div>
                      <div
                        className={styles.questionOptionFrame}
                        role="button"
                        tabIndex={0}
                        id="booleanTrue2"
                        onKeyDown={() => {}}
                        onClick={(evt) => {
                          checkRadioButton2("box2");
                          trackAnswerF(evt, track, "option_2");
                        }}
                      >
                        <input
                          type="radio"
                          name="quiz"
                          checked={box2}
                          className="w-[5%] h-5"
                        />
                        <span className="ml-2 w-[95%]">
                          {questiondata[ques].option_2}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.optionFrameInner}>
                      <div
                        className={styles.questionOptionFrame}
                        role="button"
                        tabIndex={0}
                        id="booleanFalse1"
                        onKeyDown={() => {}}
                        onClick={(evt) => {
                          checkRadioButton2("box1");
                          trackAnswerF(evt, track, "option_1");
                        }}
                      >
                        <input
                          type="radio"
                          name="quiz"
                          checked={box1}
                          className="w-[4%] h-5"
                        />
                        <div className="ml-2 w-[96%]">
                          {questiondata[ques].option_1}
                        </div>
                      </div>

                      <div
                        className={styles.questionOptionFrame}
                        role="button"
                        tabIndex={0}
                        id="booleanFalse2"
                        onKeyDown={() => {}}
                        onClick={(evt) => {
                          checkRadioButton2("box2");
                          trackAnswerF(evt, track, "option_2");
                        }}
                      >
                        <input
                          type="radio"
                          name="quiz"
                          checked={box2}
                          className="w-[4%] h-5"
                        />
                        <span className="ml-2 w-[96%]">
                          {questiondata[ques].option_2}
                        </span>
                      </div>
                      <div
                        className={styles.questionOptionFrame}
                        role="button"
                        tabIndex={0}
                        id="booleanFalse3"
                        onKeyDown={() => {}}
                        onClick={(evt) => {
                          checkRadioButton2("box3");
                          trackAnswerF(evt, track, "option_3");
                        }}
                      >
                        <input
                          type="radio"
                          name="quiz"
                          checked={box3}
                          className="w-[4%] h-5"
                        />
                        <span className="ml-2 w-[96%]">
                          {questiondata[ques].option_3}
                        </span>
                      </div>
                      <div
                        className={styles.questionOptionFrame}
                        role="button"
                        tabIndex={0}
                        id="booleanFalse4"
                        onKeyDown={() => {}}
                        onClick={(evt) => {
                          checkRadioButton2("box4");
                          trackAnswerF(evt, track, "option_4");
                        }}
                      >
                        <input
                          type="radio"
                          name="quiz"
                          checked={box4}
                          className="w-[4%] h-5"
                        />
                        <span className="ml-2 w-[96%]">
                          {questiondata[ques].option_4}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className={styles.buttonArea}>
                    <span className="mr-10 phone:mr-8">
                      {track <= 0 ? null : (
                        <Button
                          variant="secondaryRed500"
                          onClick={() => {
                            if (track > 0) {
                              prev();
                            }
                          }}
                        >
                          <p className="px-4 text-sm">Previous</p>
                        </Button>
                      )}
                    </span>
                    <span className="ml-2">
                      {track + 1 === questiondata.length ? (
                        <Button
                          variant="primaryOrange500"
                          onClick={() => {
                            setPopupHeading("Ready to Submit?");
                            setShowModal(true);
                          }}
                          id="quiz-submit-button"
                        >
                          <p className=" text-sm" id="submitQuestion">
                            {" "}
                            Submit
                          </p>
                        </Button>
                      ) : (
                        <Button
                          variant="primaryOrange500"
                          onClick={() => {
                            next();
                          }}
                        >
                          <p className=" text-sm" id="nextQuestion">
                            Next Question
                          </p>
                        </Button>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizScreen;
