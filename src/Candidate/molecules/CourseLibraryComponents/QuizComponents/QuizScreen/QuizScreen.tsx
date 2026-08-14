import { useEffect, useState } from "react";
import Image from "next/image";
import router from "next/router";
import Button from "src/Candidate/atoms/Button";
import ButtonText from "@/sharedComponents/atoms/ButtonText";
import Backdrop from "@/admin/molecules/Backdrop";
import {
  getUserCourseScore,
  updateModuleStatus4CourseLibrary,
  updateTaskStatus4CourseLibrary,
  updateUserCourseEndTimeByCourseId,
  updateUserCourseStatus4Library,
  updateUserModuleScore4Library,
  updateUserTaskScore4Library,
} from "src/pages/api/course-manager";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import ReadyToSubmitModal from "../../ReadyToSubmitModal";

import styles from "./QuizScreen.module.css";
// import { setHours } from "react-datepicker/dist/date_utils";

interface NewObjectType {
  [key: number]: string;
}

type QuizScreenProps = {
  group: string;
  currentQuiz: any;
  isMobile: boolean;
  isLastModule: boolean;
  isLastTask: boolean;
  userToken: string;
  displayModuleAndTaskAnalysisModal: (
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: string
  ) => void;
  courseScore: number;
  setTotalCourseScore: (arg: number) => void;
  correntAnswers: NewObjectType;
  setCorrectAnswers: any;
  wrongAnswers: any;
  setWrongAnswers: any;
  gameOver: boolean;
  setGameOver: (arg: boolean) => void;
};

function QuizScreen(props: QuizScreenProps): JSX.Element {
  const {
    group,
    currentQuiz,
    isMobile,
    isLastModule,
    isLastTask,
    userToken,
    displayModuleAndTaskAnalysisModal,
    courseScore,
    setTotalCourseScore,
    correntAnswers,
    setCorrectAnswers,
    wrongAnswers,
    setWrongAnswers,
    gameOver,
    setGameOver,
  } = props;

  console.log("DURATION quiz testing>>>....", currentQuiz, group);

  // const duration = Number(currentQuiz.duration.replace(/\D/g, ""));
  const duration = currentQuiz.duration.split(":");
  // const durationHour = Number(duration[0].replace(/\D/g, ""));
  const durationMinute = Number(duration[1].replace(/\D/g, ""));
  const durationSeconds = Number(duration[2].replace(/\D/g, ""));
  // console.log("DURATION....", duration);

  const s = 60;
  const [track, setTrack] = useState<number>(0);
  const [track1, setTrack1] = useState<number>(1);
  const [ob, setob] = useState<NewObjectType>({});
  const [hour] = useState(0);
  const [minutes, setMinutes] = useState(
    durationSeconds > 0 ? durationMinute : durationMinute - 1
  );
  // const [minutes, setMinutes] = useState(
  //   durationMinute > 0 ? durationMinute - 1 : durationMinute
  // );
  // const [seconds, setSeconds] = useState(59);
  const [seconds, setSeconds] = useState(durationSeconds);

  const [ques, setQues] = useState(track);
  const [displaySubmitModal, setDisplaySubmitModal] = useState(false);
  // const [gameOver, setGameOver] = useState(false);
  const [numberAttempt, setNumberAttempt] = useState(0);

  const [box1, setBox1] = useState(false);
  const [box2, setBox2] = useState(false);
  const [box3, setBox3] = useState(false);
  const [box4, setBox4] = useState(false);
  const [rapUp, setRapUp] = useState(false);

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

  const trackAnswerF = (evt: any, track2: number, op: string) => {
    const newObj: NewObjectType = {};
    newObj[track2] = op;
    setob({
      ...ob,
      ...newObj,
    });
  };

  function displayTimeOut() {
    if (rapUp === false) {
      setGameOver(true);
    } else {
      setGameOver(false);
    }
  }

  const [continueCounter, setContinueCounter] = useState(true);

  const [isLoading, setIsLoading] = useState(false);

  const saveLocalStorageData = (
    score1: Number,
    totalScore: Number,
    quizLength: Number,
    quizCorrect: Number,
    quizWrong: Number,
    quizModal: String
  ) => {
    localStorage.setItem("quizScore", `${score1}`);
    localStorage.setItem("quizTotalScore", `${totalScore}`);
    localStorage.setItem("quizLength", `${quizLength}`);
    localStorage.setItem("quizCorrect", `${quizCorrect}`);
    localStorage.setItem("quizWrong", `${quizWrong}`);
    localStorage.setItem("modalStatus", `${quizModal}`);
  };

  const evaluate = (result: any[] | NewObjectType) => {
    setDisplaySubmitModal(false);
    setIsLoading(true);
    let correct = 0;
    let wrong = 0;
    const newObjCorrect: NewObjectType = {};
    const newObjFailed: NewObjectType = {};
    currentQuiz.quiz_questions.forEach(
      (
        item: {
          question: string;
          correct_option: any;
        },
        index: number
      ) => {
        if (result[index] === item.correct_option) {
          correct += 1;

          newObjCorrect[index] = item.question;
          setCorrectAnswers({
            ...correntAnswers,
            ...newObjCorrect,
          });
        } else {
          wrong += 1;

          newObjFailed[index] = item.question;
          setWrongAnswers({
            ...wrongAnswers,
            ...newObjFailed,
          });
        }
      }
    );
    const total = currentQuiz.quiz_questions.length;
    const score = Math.round((correct / total) * 100);

    // getResultsValue(score, correct, wrong);

    let status = "IN PROGRESS";
    let modalStatus = "fail";

    const passMark = Number(currentQuiz.pass_mark.replace(/\D/g, "")) || 0;

    if (score >= passMark) {
      status = "COMPLETED";
      modalStatus = "pass";
    }

    // function submit() {
    setNumberAttempt(numberAttempt + 1);
    const attempts = numberAttempt + 1;

    if (localStorage.getItem("candidate-current-isModuleOnly") === "true") {
      updateUserModuleScore4Library(
        Number(`${localStorage.getItem("candidate-current-moduleId")}`),
        status,
        score,
        attempts,
        correct,
        wrong,
        userToken
      )
        .then(() => {
          if (status === "COMPLETED") {
            if (isLastModule && isLastTask && status === "COMPLETED") {
              updateUserCourseStatus4Library(
                Number(`${localStorage.getItem("candidate_user_course_id")}`),
                "COMPLETED",
                userToken
              ).then(() => {
                getUserCourseScore(
                  Number(`${localStorage.getItem("candidate_user_course_id")}`),
                  userToken
                ).then((scoreResponse) => {
                  updateUserCourseEndTimeByCourseId(
                    Number(
                      `${localStorage.getItem("candidate_user_course_id")}`
                    ),
                    userToken
                  ).then(() => {
                    setTotalCourseScore(scoreResponse.data.total_score);
                    setIsLoading(false);

                    displayModuleAndTaskAnalysisModal(
                      score,
                      scoreResponse.data.total_score,
                      currentQuiz.quiz_questions.length,
                      correct,
                      wrong,
                      modalStatus
                    );
                    saveLocalStorageData(
                      score,
                      scoreResponse.data.total_score,
                      currentQuiz.quiz_questions.length,
                      correct,
                      wrong,
                      modalStatus
                    );
                  });
                });
              });
            } else if (localStorage.getItem("nextIsModule") === "true") {
              console.log(
                "GGGGGGGGGGGGGGG1",
                localStorage.getItem("nextIsModule")
              );
              updateModuleStatus4CourseLibrary(
                Number(`${localStorage.getItem("nextModuleId")}`),
                Number(`${localStorage.getItem("candidate_user_course_id")}`),
                "IN PROGRESS",
                userToken
              ).then(() => {
                console.log(
                  "GGGGGGGGGGGGGGG2",
                  `${localStorage.getItem("nextTaskId")}`
                );
                updateTaskStatus4CourseLibrary(
                  Number(`${localStorage.getItem("nextTaskId")}`),
                  "IN PROGRESS",
                  userToken
                ).then(() => {
                  getUserCourseScore(
                    Number(
                      `${localStorage.getItem("candidate_user_course_id")}`
                    ),
                    userToken
                  ).then((scoreResponse) => {
                    setTotalCourseScore(scoreResponse.data.total_score);

                    setIsLoading(false);
                    // setRapUp(true);
                    displayModuleAndTaskAnalysisModal(
                      score,
                      scoreResponse.data.total_score,
                      currentQuiz.quiz_questions.length,
                      correct,
                      wrong,
                      modalStatus
                    );
                    saveLocalStorageData(
                      score,
                      scoreResponse.data.total_score,
                      currentQuiz.quiz_questions.length,
                      correct,
                      wrong,
                      modalStatus
                    );
                  });
                });
              });
            } else {
              updateModuleStatus4CourseLibrary(
                Number(`${localStorage.getItem("nextModuleId")}`),
                Number(`${localStorage.getItem("candidate_user_course_id")}`),
                "IN PROGRESS",
                userToken
              ).then(() => {
                console.log(">>>>>>>>>>>>>>>>>>>>>>>");

                getUserCourseScore(
                  Number(`${localStorage.getItem("candidate_user_course_id")}`),
                  userToken
                ).then((scoreResponse) => {
                  setTotalCourseScore(scoreResponse.data.total_score);

                  setIsLoading(false);
                  //  setRapUp(true);
                  displayModuleAndTaskAnalysisModal(
                    score,
                    scoreResponse.data.total_score,
                    currentQuiz.quiz_questions.length,
                    correct,
                    wrong,
                    modalStatus
                  );
                  saveLocalStorageData(
                    score,
                    scoreResponse.data.total_score,
                    currentQuiz.quiz_questions.length,
                    correct,
                    wrong,
                    modalStatus
                  );
                });
              });
            }
          } else {
            getUserCourseScore(
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              userToken
            ).then((scoreResponse) => {
              setTotalCourseScore(scoreResponse.data.total_score);

              setIsLoading(false);
              // setRapUp(true);
              displayModuleAndTaskAnalysisModal(
                score,
                scoreResponse.data.total_score,
                currentQuiz.quiz_questions.length,
                correct,
                wrong,
                modalStatus
              );
              saveLocalStorageData(
                score,
                scoreResponse.data.total_score,
                currentQuiz.quiz_questions.length,
                correct,
                wrong,
                modalStatus
              );
            });
          }
        })
        .catch(() => {});
    } else {
      // console.log(
      //   "YYYYYYYYYYYYYY",
      //   status,
      //   Number(`${localStorage.getItem("candidate-current-taskId")}`)
      // );

      updateUserTaskScore4Library(
        Number(`${localStorage.getItem("candidate-current-taskId")}`),
        status,
        score,
        attempts,
        correct,
        wrong,
        userToken
      )
        .then(() => {
          console.log(
            "CHECKING IF LASTTTTTTTTTTTT",
            isLastModule,
            "...",
            isLastTask,
            "..",
            status
          );

          updateUserCourseEndTimeByCourseId(
            Number(`${localStorage.getItem("candidate_user_course_id")}`),
            userToken
          ).then(() => {});

          if (isLastModule && isLastTask && status === "COMPLETED") {
            //   console.log("CHECKING IF LASTTTTTTTTTTTT    is last");
            updateModuleStatus4CourseLibrary(
              Number(`${localStorage.getItem("candidate-current-moduleId")}`),
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              "COMPLETED",
              userToken
            ).then(() => {
              //   console.log("CHECKING IF LASTTTTTTTTTTTT  course section 1");
              updateUserCourseStatus4Library(
                Number(`${localStorage.getItem("candidate_user_course_id")}`),
                "COMPLETED",
                userToken
              ).then(() => {
                getUserCourseScore(
                  Number(`${localStorage.getItem("candidate_user_course_id")}`),
                  userToken
                ).then((scoreResponse) => {
                  setTotalCourseScore(scoreResponse.data.total_score);

                  setIsLoading(false);
                  // setRapUp(true);
                  displayModuleAndTaskAnalysisModal(
                    score,
                    scoreResponse.data.total_score,
                    currentQuiz.quiz_questions.length,
                    correct,
                    wrong,
                    modalStatus
                  );
                  saveLocalStorageData(
                    score,
                    scoreResponse.data.total_score,
                    currentQuiz.quiz_questions.length,
                    correct,
                    wrong,
                    modalStatus
                  );
                });
              });
            });
          } else if (
            localStorage.getItem("nextIsModule") === "true" &&
            isLastTask
          ) {
            //  console.log("DDDDDDDDD",localStorage.getItem("nextIsModule"),isLastTask,"+++++",`${localStorage.getItem("nextModuleId")}`,"****",`${localStorage.getItem("candidate_user_course_id")}` )

            updateModuleStatus4CourseLibrary(
              Number(`${localStorage.getItem("nextModuleId")}`),
              Number(`${localStorage.getItem("candidate_user_course_id")}`),
              "IN PROGRESS",
              userToken
            ).then(() => {
              updateModuleStatus4CourseLibrary(
                Number(`${localStorage.getItem("candidate-current-moduleId")}`),
                Number(`${localStorage.getItem("candidate_user_course_id")}`),
                "COMPLETED",
                userToken
              ).then(() => {
                //  console.log(
                //   "CHECKING IF LASTTTTTTTTTTTT inside next module id",
                //   Number(`${localStorage.getItem("nextModuleId")}`)
                // );
                updateTaskStatus4CourseLibrary(
                  Number(`${localStorage.getItem("nextTaskId")}`),
                  "IN PROGRESS",
                  userToken
                ).then(() => {
                  // console.log(
                  //   "CHECKING IF LASTTTTTTTTTTTT inside next task id",
                  //   Number(`${localStorage.getItem("nextTaskId")}`)
                  // );

                  getUserCourseScore(
                    Number(
                      `${localStorage.getItem("candidate_user_course_id")}`
                    ),
                    userToken
                  ).then((scoreResponse) => {
                    setTotalCourseScore(scoreResponse.data.total_score);

                    setIsLoading(false);
                    // setRapUp(true);
                    displayModuleAndTaskAnalysisModal(
                      score,
                      scoreResponse.data.total_score,
                      currentQuiz.quiz_questions.length,
                      correct,
                      wrong,
                      modalStatus
                    );
                    saveLocalStorageData(
                      score,
                      scoreResponse.data.total_score,
                      currentQuiz.quiz_questions.length,
                      correct,
                      wrong,
                      modalStatus
                    );
                  });
                });
              });
            });
          } else {
            //  console.log("FFFFFFFFF")
            //   //  console.log("kkkkkkkkkkkkkk");
            //   updateModuleStatus4CourseLibrary(
            //     Number(`${localStorage.getItem("nextModuleId")}`),
            //     Number(`${localStorage.getItem("candidate_user_course_id")}`),
            //     "IN PROGRESS",
            //     userToken
            //   );

            updateTaskStatus4CourseLibrary(
              Number(`${localStorage.getItem("nextTaskId")}`),
              "IN PROGRESS",
              userToken
            ).then(() => {
              getUserCourseScore(
                Number(`${localStorage.getItem("candidate_user_course_id")}`),
                userToken
              ).then((scoreResponse) => {
                setTotalCourseScore(scoreResponse.data.total_score);

                setIsLoading(false);
                //   setRapUp(true);
                displayModuleAndTaskAnalysisModal(
                  score,
                  scoreResponse.data.total_score,
                  currentQuiz.quiz_questions.length,
                  correct,
                  wrong,
                  modalStatus
                );
                saveLocalStorageData(
                  score,
                  scoreResponse.data.total_score,
                  currentQuiz.quiz_questions.length,
                  correct,
                  wrong,
                  modalStatus
                );
              });
            });
          }
        })
        .catch((err) => err);
    }
    // }
  };

  useEffect(() => {
    if (localStorage.getItem("quizStatus") === "completed") {
      setContinueCounter(false);
      setMinutes(0);
      setSeconds(0);
      setGameOver(false);
      displayModuleAndTaskAnalysisModal(
        Number(localStorage.getItem("quizScore")),
        Number(localStorage.getItem("quizTotalScore")),
        Number(localStorage.getItem("quizLength")),
        Number(localStorage.getItem("quizCorrect")),
        Number(localStorage.getItem("quizWrong")),
        `${localStorage.getItem("modalStatus")}`
      );
    }
  }, []);

  useEffect(() => {
    if (continueCounter && rapUp === false && !gameOver) {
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
        if (minutes <= 0 && seconds <= 0 && rapUp === false) {
          localStorage.setItem("quizStatus", "completed");
          displayTimeOut();
          setRapUp(true);

          setMinutes(0);
          setSeconds(0);

          evaluate(ob);
          setContinueCounter(false);
          console.log("jhkjnl.");
          return () => {
            clearInterval(interval);
          };
        }
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
    // else{
    //   closeBackDrop()
    // }
  }, [seconds]);

  const resetCheckValues = () => {
    setBox1(false);
    setBox2(false);
    setBox3(false);
    setBox4(false);
  };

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

  // const closeBackDrop = () => {
  //   setMinutes(0)
  //   setSeconds(0)
  //     setContinueCounter(false)
  //     setRapUp(true)
  //     setGameOver(false);
  //   };

  return (
    <div className={styles.frame}>
      {isLoading && (
        <Backdrop>
          <LoadingState />
        </Backdrop>
      )}
      <input
        type="hidden"
        value={currentQuiz.quiz_questions.length}
        id="numQuiz"
      />
      {displaySubmitModal && (
        <ReadyToSubmitModal
          closeModal={setDisplaySubmitModal}
          callBack={evaluate}
          ob={ob}
        />
      )}

      <div className={styles.innerFrameMain}>
        <div className={styles.innerFrame}>
          <div className={styles.topArea}>
            <div className={styles.topLeft}>
              Question {track + 1} of {currentQuiz.quiz_questions.length}
            </div>
            <div className={styles.topRight}>
              <div className={styles.timerStyle}>
                <Image
                  src="/icons/courseLibraryIcons/QuizIcon/timer.svg"
                  height={16}
                  width={16}
                  alt="timer"
                />
                <span className={styles.timer1}>
                  {("0" + hour).slice(-2)}:{("0" + minutes).slice(-2)}:
                  {("0" + seconds).slice(-2)}
                </span>
                <span className={styles.timer2}>left</span>
              </div>
            </div>
          </div>

          <div className={styles.questionPane}>
            <div className={styles.question}>
              {currentQuiz.quiz_questions[ques].question}
            </div>
            {/* <div className={styles.category}>
              Category: {group === "?" ? "" : group}
            </div> */}
          </div>

          <div className={styles.optionSection}>
            {currentQuiz.quiz_questions[track].option_is_boolean === true ? (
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
                    {currentQuiz.quiz_questions[ques].option_1}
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
                    {currentQuiz.quiz_questions[ques].option_2}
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
                    {currentQuiz.quiz_questions[ques].option_1}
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
                    {currentQuiz.quiz_questions[ques].option_2}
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
                    {currentQuiz.quiz_questions[ques].option_3}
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
                    {currentQuiz.quiz_questions[ques].option_4}
                  </span>
                </div>
              </div>
            )}

            {/* 
          <div
            className={styles.questionOptionFrame}
            role="button"
            tabIndex={0}
            id="booleanFalse3"
            onKeyDown={() => {}}
            // onClick={(evt) => {
            //   checkRadioButton2("box3");
            //   trackAnswerF(evt, track, "option_3");
            // }}
          >
            <input
              type="checkbox"
              name="quiz"
              // checked={box3}
              className={styles.checkBox}
            />
            <span className={styles.answer}>
              The Sprint Retrospective
            </span>
          </div>

          <div
            className={styles.questionOptionFrame}
            role="button"
            tabIndex={0}
            id="booleanFalse3"
            onKeyDown={() => {}}
            // onClick={(evt) => {
            //   checkRadioButton2("box3");
            //   trackAnswerF(evt, track, "option_3");
            // }}
          >
            <input
              type="checkbox"
              name="quiz"
              // checked={box3}
              className={styles.checkBox}
            />
            <span className={styles.answer}>
              The Sprint Review
            </span>
          </div>
 */}
          </div>
        </div>
      </div>

      <div className="w-full h-[15%] px-[24px] py-[20px] border-t-[1px] border-[#DEDEDE]">
        <div
          className={isMobile ? styles.controlPanelMobile : styles.controlPanel}
        >
          {isMobile && (
            <div className="w-full h-full gap-x-4 flex ">
              <div className="w-1/2 h-full">
                <Button
                  variant="blackFrame"
                  width={"full"}
                  onClick={() => {
                    if (track < 1) {
                      router.push(
                        "/candidate/course-library/my-courses/learners-page/quiz/quiz-intro"
                      );
                    } else {
                      prev();
                    }
                  }}
                >
                  <ButtonText>Back</ButtonText>
                </Button>
              </div>
              <div className="w-1/2 h-full ">
                <Button
                  variant="quizPrimaryBlue500"
                  width={"normal"}
                  onClick={() => {
                    if (track + 1 === currentQuiz.quiz_questions.length) {
                      setDisplaySubmitModal(true);
                    } else {
                      console.log(courseScore);
                      next();
                    }
                  }}
                >
                  <p className="px-6 phone:px-4 flex items-center">
                    {track + 1 === currentQuiz.quiz_questions.length ? (
                      "Submit"
                    ) : isMobile ? (
                      <span className="mr-2">Next</span>
                    ) : (
                      "Next Question"
                    )}
                    {track + 1 < currentQuiz.quiz_questions.length && (
                      <Image
                        src={
                          "/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/arrow-right.svg"
                        }
                        width={16}
                        height={16}
                        alt="arrow"
                        className=""
                      />
                    )}{" "}
                  </p>
                </Button>
              </div>
            </div>
          )}

          {!isMobile && (
            <Button
              variant="blackFrame"
              width={"normal"}
              onClick={() => {
                if (track < 1) {
                  router.push(
                    "/candidate/course-library/my-courses/learners-page/quiz/quiz-intro"
                  );
                } else {
                  prev();
                }
              }}
            >
              <span
                className={`${
                  track < 1 ? "px-[12px]" : "px-[24px]"
                }  flex items-center justify-center`}
              >
                <Image
                  src={
                    "/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/arrow-left.svg"
                  }
                  width={16}
                  height={16}
                  alt="arrow"
                />
                <p className="w-full ml-2">
                  {track < 1 ? "Back" : "Previous Question"}
                </p>
              </span>
            </Button>
          )}
          {!isMobile && (
            <Button
              variant="quizPrimaryBlue500"
              width={"normal"}
              onClick={() => {
                if (track + 1 === currentQuiz.quiz_questions.length) {
                  setDisplaySubmitModal(true);
                } else {
                  console.log(courseScore);
                  next();
                }
              }}
              id="submitQuetionbtn"
            >
              <p className="px-4 mr-2 ">
                {track + 1 === currentQuiz.quiz_questions.length
                  ? "Submit"
                  : "Next Question"}
              </p>
              {track + 1 < currentQuiz.quiz_questions.length && (
                <Image
                  src={
                    "/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/arrow-right.svg"
                  }
                  width={16}
                  height={16}
                  alt="arrow"
                />
              )}
            </Button>
          )}

          <div className="phone:w-[54px] h-[24px] flex gap-x-[16px]">
            {/* <Image
                        src="/icons/courseLibraryIcons/QuizIcon/settings1.svg"
                        alt=""
                        width={24}
                        height={24}
                      /> */}
            {!isMobile && (
              <Image
                src="/icons/courseLibraryIcons/QuizIcon/expand1.svg"
                alt="expand"
                width={24}
                height={24}
              />
            )}
            {/* {!isMobile && (
                        <Image
                          src="/icons/courseLibraryIcons/QuizIcon/more.svg"
                          alt=""
                          width={24}
                          height={24}
                        />
                      )} */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizScreen;
