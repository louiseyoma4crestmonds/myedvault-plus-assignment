import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import Image from "next/image";

import CertificationPopup from "src/Candidate/molecules/QuizComponents/CertificationPopup";
import PageTitle from "src/Candidate/atoms/PageTitle";
import QuizIntro from "src/Candidate/molecules/QuizIntro";
import QuizScreen from "src/Candidate/molecules/QuizScreen";
import QuizFinalPop from "src/Candidate/molecules/QuizFinalPop";
import Backdrop from "src/Candidate/molecules/Backdrop";
// import QuizNavUtility from "src/Candidate/molecules/QuizComponents/QuizNavUtility";
import LearningIntro from "src/Candidate/molecules/QuizComponents/LearningIntro";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import {
  getCourseStatus,
  getModuleDetails,
  getModuleQuizQuestionsById,
  getQuizDetails,
  getQuizQuestions,
  getUserCourseScore,
  getUserId,
  // getUserScore,
  getUserTaskNModule,
  // updateUserModuleStatus,
  // updateUserTaskStatus,
} from "src/pages/api/course-manager";
import { getSessionDetails } from "src/pages/api/user";

type QuizProp = {
  id: number;
  quiz_title: string;
  duration: string;
  pass_mark: string;
  task: number;
};

function Quizbackground(): JSX.Element {
  const { status } = useSession();

  const [pageReady, setPageReady] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<QuizProp>({
    quiz_title: "",
    duration: "",
    pass_mark: "",
    task: 0,
    id: 0,
  });
  const [currentQuizScore, setCurrentQuizScore] = useState("");
  const [questiondata, setQuestionData] = useState<any>([]);
  const [quizDetails, setQuizDetails] = useState<any>({});
  const [currentCorrectScore, setCurrentCorrectScore] = useState("");
  const [currentWrongScore, setCurrentWrongScore] = useState("");
  const [screenPhase, setScreenPhase] = useState("");
  const [mainPassMark, setMainPassMark] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [userTotalScore, setUserTotalScore] = useState<number>(0);
  const [stage, setStage] = useState("");
  const [imgClicked] = useState(true);
  const [isLastModule, setIsLastModule] = useState(false);

  const [lastObjective, setLastObjective] = useState(false);

  const [userLearningJourney] = useState();
  const [userActualObjectiveId] = useState("");

  const [showRetry, setShowRetry] = useState(false);

  const [currentTask, setCurrentTask] = useState<any>();
  const [nextTask, setNextTask] = useState<any>();
  const [nextIsModule, setNextIsModule] = useState(false);
  const [currentIsModule, setCurrentIsModule] = useState(false);

  const [userMainId, setUserMainId] = useState(0);
  const [userMainToken, setUserMainToken] = useState("");
  const [hasQuiz, setHasQuiz] = useState(false);
  const [lastCourse, setLastCourse] = useState(false);
  const [courseTitle, setCourseTitle] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  useEffect(() => {
    setStage(localStorage.getItem("candidateStage") || "");
    setScreenPhase(localStorage.getItem("candidateStage") || "");
  }, []);

  const getPassMark = (mark: string) => {
    if (mark.includes("-")) {
      const result = mark.split("-");
      setMainPassMark(Number(result[0]));
    } else {
      setMainPassMark(Number(mark));
    }
  };

  const loadTaskQuestion = (quizId: number, token: string) => {
    getQuizQuestions(quizId, token).then((questionResponse) => {
      setQuestionData(questionResponse.data.data);
      setPageReady(true);
    });
  };

  const loadModuleQuestion = (quizId: number, token: string) => {
    getModuleQuizQuestionsById(quizId, token).then((questionResponse) => {
      setQuestionData(questionResponse.data.data);
      setPageReady(true);
    });
  };

  const loadQuizDetails = (task_id: number, email: string, token: string) => {
    getQuizDetails(task_id, email, token).then((quizDetailResponse) => {
      setQuizDetails(quizDetailResponse.data.data);
    });
  };
  const loadModuleDetails = (
    module_id: number,
    task_id: number,
    email: string,
    token: string
  ) => {
    getModuleDetails(module_id, task_id, email, token).then(
      (moduleDetailResponse) => {
        setQuizDetails(moduleDetailResponse.data.data);
      }
    );
  };

  const [totalCourse, setTotalCourse] = useState(0);
  const [completedLength, setCompletedLength] = useState(0);
  const [nextCourse, setNextCourse] = useState([]);
  const [currentCourse, setCurrentCourse] = useState([]);

  const getTotalScore = (neededToken: any) => {
    getUserCourseScore(
      Number(localStorage.getItem("candidate-courseId")),
      neededToken
    ).then((scoreResponse) => {
      //    console.log("?/////////////////",scoreResponse.data.total_score)
      setUserTotalScore(scoreResponse.data.total_score);
    });
    // getUserScore(neededUserId, neededToken).then((scoreResponse) => {
    //   setUserTotalScore(scoreResponse.data.total_score);
    // });
  };

  const getUserTaskNsubTask = () => {
    getSessionDetails().then((response: any) => {
      if (response === null || response === undefined) {
        Router.replace(
          {
            pathname: "/admin-portal/onboarding/sign-in",
          },
          "/admin-portal/onboarding/sign-in"
        );
      } else {
        getUserId(
          response.user.user.token.token.email,
          response.user.user.token.token.userToken
        ).then((userIdResponse) => {
          if (userIdResponse.data.data.id !== undefined) {
            setUserMainId(userIdResponse.data.data.id);
            setUserMainToken(response.user.user.token.token.userToken);

            // getTotalScore(
            //   userIdResponse.data.data.id,
            //   response.user.user.token.token.userToken
            // );

            getTotalScore(response.user.user.token.token.userToken);

            getCourseStatus(
              userIdResponse.data.data.id,
              response.user.user.token.token.userToken
            ).then((courseResponse) => {
              const totalCourse1 = courseResponse.data.courses.length;
              const completedLength1 = courseResponse.data.courses.filter(
                (course: any) => course.course_status === "COMPLETED"
              ).length;

              //   console.log("LAST COURSESSSS",courseResponse.data.courses.length,"//",courseResponse.data.courses.filter(
              //   (course: any) => course.course_status === "COMPLETED"
              // ).length)
              setTotalCourse(totalCourse1);
              setCompletedLength(completedLength1 + 1);
              setLastCourse(completedLength1 === totalCourse1);

              //   console.log("COURSEEEEEEEEEEEE",courseResponse)

              courseResponse.data.courses.forEach(
                (courseCheck: any, course_index: number) => {
                  //  if (courseCheck.course_status === "IN PROGRESS") {
                  if (
                    courseCheck.id ===
                    Number(localStorage.getItem("candidate-courseId"))
                  ) {
                    setCurrentCourse(courseCheck);

                    if (!(completedLength1 === totalCourse1 - 1)) {
                      setNextCourse(
                        courseResponse.data.courses[course_index + 1]
                      );

                      return courseResponse.data.courses[course_index + 1];
                    }
                    return courseCheck;
                  }
                }
              );
            });

            getUserTaskNModule(
              Number(localStorage.getItem("courseId")),
              userIdResponse.data.data.id,
              response.user.user.token.token.userToken
            ).then((userTaskNModuleResponse) => {
              console.log("userTaskNModuleResponse", userTaskNModuleResponse);

              setCourseTitle(userTaskNModuleResponse.data.course_title);
              userTaskNModuleResponse.data.data.forEach(
                (userTask: any, taskIndex: number) => {
                  if (userTask.data.task.progress_status === "IN PROGRESS") {
                    if (userTask.data.task.has_children) {
                      console.log("userTask.data?????", userTask.data);
                      userTask.data.module.forEach(
                        (module: any, moduleIndex: number) => {
                          if (module.progress_status === "IN PROGRESS") {
                            setCurrentTask(module);

                            setCurrentIsModule(true);

                            if (
                              taskIndex >=
                                userTaskNModuleResponse.data.data.length - 1 &&
                              moduleIndex >= userTask.data.module.length - 1
                            ) {
                              setLastObjective(true);
                              setIsLastModule(true);
                            } else {
                              setLastObjective(false);

                              if (
                                moduleIndex >=
                                userTask.data.module.length - 1
                              ) {
                                //  console.log("is ladt module set value.....",userTaskNModuleResponse.data,"task index",taskIndex)
                                setIsLastModule(true);

                                if (
                                  userTaskNModuleResponse.data.data[
                                    taskIndex + 1
                                  ].data.task.has_children
                                ) {
                                  // setNextTask(
                                  //   userTaskNModuleResponse.data.data[
                                  //     taskIndex + 1
                                  //   ].data.module[moduleIndex + 1]
                                  // );
                                  setNextTask(
                                    userTaskNModuleResponse.data.data[
                                      taskIndex + 1
                                    ].data.module[0]
                                  );
                                  setNextIsModule(true);
                                } else {
                                  setNextTask(
                                    userTaskNModuleResponse.data.data[
                                      taskIndex + 1
                                    ].data.task
                                  );
                                  setNextIsModule(false);
                                }
                              } else {
                                setNextTask(
                                  userTask.data.module[moduleIndex + 1]
                                );
                                setNextIsModule(true);
                              }
                            }
                            loadModuleQuestion(
                              module.module_quiz[0].id,
                              response.user.user.token.token.userToken
                            );

                            getPassMark(module.module_quiz[0].pass_mark);

                            setCurrentQuiz(module.module_quiz[0]);

                            loadModuleDetails(
                              module.id,
                              module.task_id,
                              response.user.user.token.token.email,
                              response.user.user.token.token.userToken
                            );
                          }
                        }
                      );
                    } else {
                      setCurrentTask(userTask.data);
                      setCurrentIsModule(false);
                      if (
                        taskIndex >=
                        userTaskNModuleResponse.data.data.length - 1
                      ) {
                        setLastObjective(true);
                      } else {
                        setLastObjective(false);
                        if (
                          userTaskNModuleResponse.data.data[taskIndex + 1].data
                            .task.has_children
                        ) {
                          setNextTask(
                            userTaskNModuleResponse.data.data[taskIndex + 1]
                              .data.module[0]
                          );
                          setNextIsModule(true);
                        } else {
                          setNextTask(
                            userTaskNModuleResponse.data.data[taskIndex + 1]
                              .data
                          );
                          setNextIsModule(false);
                        }
                      }

                      setHasQuiz(userTask.data.task.task_quiz.length > 0);

                      if (userTask.data.task.task_quiz.length > 0) {
                        loadTaskQuestion(
                          userTask?.data?.task?.task_quiz[0]?.id,
                          response.user.user.token.token.userToken
                        );

                        getPassMark(userTask.data.task.task_quiz[0].pass_mark);

                        setCurrentQuiz(userTask.data.task.task_quiz[0]);

                        loadQuizDetails(
                          userTask.data.task.id,
                          response.user.user.token.token.email,
                          response.user.user.token.token.userToken
                        );
                      } else {
                        setPageReady(true);
                      }
                    }
                  }
                }
              );
            });
          }
        });
      }
    });
  };

  useEffect(() => {
    getSessionDetails().then((response: any) => {
      if (response === null || response === undefined) {
        Router.replace(
          {
            pathname: "/admin-portal/onboarding/sign-in",
          },
          "/admin-portal/onboarding/sign-in"
        );
      } else if (localStorage.getItem("candidateStage") !== "congratulations") {
        getUserTaskNsubTask();
      }
    });
  }, []);

  useEffect(() => {
    if (localStorage.getItem("candidateStage") === "congratulations") {
      getSessionDetails().then((response: any) => {
        if (response === null || response === undefined) {
          Router.replace(
            {
              pathname: "/admin-portal/onboarding/sign-in",
            },
            "/admin-portal/onboarding/sign-in"
          );
        } else {
          getUserId(
            response.user.user.token.token.email,
            response.user.user.token.token.userToken
          ).then((userIdResponse) => {
            //  console.log("userIdResponse..........",userIdResponse)
            if (userIdResponse.data.data.id !== undefined) {
              setUserMainId(userIdResponse.data.data.id);
              setUserMainToken(response.user.user.token.token.userToken);

              getCourseStatus(
                userIdResponse.data.data.id,
                response.user.user.token.token.userToken
              ).then((courseResponse) => {
                const totalCourse1 = courseResponse.data.courses.length;
                const completedLength1 = courseResponse.data.courses.filter(
                  (course: any) => course.course_status === "COMPLETED"
                ).length;

                setTotalCourse(totalCourse1);
                setCompletedLength(completedLength1);
                setLastCourse(completedLength1 === totalCourse1);
                setPageReady(true);
              });
            }
          });
        }
      });
    }
  }, []);

  const setLearningQuiz = () => {};

  const getResultsValue = (
    quizScore: string | number,
    correct: string | number,
    wrong: string | number
  ) => {
    let quizScore2 = 0;
    let correct2 = 0;
    let wrong2 = 0;

    if (quizScore === "") {
      quizScore2 = 0;
    } else {
      quizScore2 = Number(quizScore);
    }
    if (correct === "") {
      correct2 = 0;
    } else {
      correct2 = Number(correct);
    }

    if (wrong === "") {
      wrong2 = 0;
    } else {
      wrong2 = Number(wrong);
    }

    setCurrentQuizScore(quizScore2 + "");
    setCurrentCorrectScore(correct2 + "");
    setCurrentWrongScore(wrong2 + "");
  };

  const startQuiz = () => {
    if (questiondata.length > 0) {
      setScreenPhase("test");
    }
  };

  const closeQuiz = () => {
    setScreenPhase("finish");
  };

  if (pageReady) {
    return (
      <div className="w-full h-full relative">
        <PageTitle title="Quiz Page" />

        <img
          src="/icons/QuizBackground.png"
          alt="background"
          className="w-screen h-screen"
        />
        <div className="absolute w-full h-full top-0 left-0">
          {stage === "intro" && (
            <div className="flex justify-between h-20 pt-4 px-10 phone:px-4 phone:justify-center phone:w-full">
              <div className="phone:invisible phone:w-0">
                <span
                  onClick={() => {
                    localStorage.setItem("objectiveState", "objective");
                    Router.push({
                      pathname: "/candidate/learningJourney",
                    });
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={() => {}}
                >
                  <Image
                    src="/images/saas-logo.svg"
                    alt="Crest Learn"
                    width={140}
                    height={26}
                    className="cursor-pointer"
                  />
                </span>
              </div>
            </div>
          )}

          <div className="w-full h-[calc(100vh-5rem)]  phone:h-[calc(100vh-5rem)] flex justify-center items-center phone:items-start overflow-y-auto ">
            {stage === "intro" && (
              <LearningIntro
                title={
                  currentIsModule ? currentTask.title : currentTask?.task?.title
                }
                currentScore={
                  currentIsModule ? currentTask.score : currentTask?.task?.score
                }
                id={currentIsModule ? currentTask.id : currentTask?.task?.id}
                learningObjectId={`${userActualObjectiveId} `}
                journey={`${userLearningJourney} `}
                getLearningQuiz={setLearningQuiz}
                quizTitle={
                  hasQuiz === true
                    ? currentIsModule
                      ? currentTask.module_quiz[0].quiz_title
                      : currentTask.task.task_quiz[0].quiz_title
                    : {}
                }
                showRetry={showRetry}
                setShowRetry={setShowRetry}
                //  hasQuiz={hasQuiz}
              />
            )}

            {screenPhase === "quiz" ? (
              <Backdrop>
                <QuizIntro
                  quizTitle={currentQuiz.quiz_title}
                  startQuiz={startQuiz}
                  passMark={currentQuiz.pass_mark}
                  quizSize={questiondata.length}
                  duration={Number(currentQuiz.duration.replace(/\D/g, ""))}
                />
              </Backdrop>
            ) : screenPhase === "test" ? (
              <div className="w-full h-[calc(100vh-5rem)] phone:h-[calc(100vh-5rem)] flex justify-center items-center phone:items-start overflow-y-auto">
                {questiondata.length > 0 ? (
                  <QuizScreen
                    questiondata={questiondata}
                    duration={Number(
                      questiondata[0].quiz.duration.replace(/\D/g, "")
                    )}
                    getResultsValue={getResultsValue}
                    currentScore={quizDetails.score}
                    currentStatus={quizDetails.progress_status}
                    closeQuiz={closeQuiz}
                    userTotalScore={userTotalScore}
                    mainPassMark={mainPassMark}
                    gameOver={gameOver}
                    setGameOver={setGameOver}
                    numberAttempt={quizDetails.attempts}
                    setShowRetry={setShowRetry}
                    currentIsModule={currentIsModule}
                    userMainId={userMainId}
                    userMainToken={userMainToken}
                    currentTask={currentTask}
                    lastObjective={lastObjective}
                    nextTask={nextTask}
                    nextIsModule={nextIsModule}
                    lastCourse={lastCourse}
                    currentCourse={currentCourse}
                    isLastModule={isLastModule}
                  />
                ) : null}
              </div>
            ) : screenPhase === "finish" && gameOver === false ? (
              currentQuizScore !== "" ? (
                <Backdrop>
                  <QuizFinalPop
                    currentQuizScore={currentQuizScore}
                    currentCorrectScore={currentCorrectScore}
                    currentWrongScore={currentWrongScore}
                    totalScore={userTotalScore + ""}
                    setScreenPhase={setScreenPhase}
                    setStage={setStage}
                    quizTitle={currentQuiz.quiz_title}
                    questionSize={questiondata.length}
                    mainPassMark={mainPassMark}
                    lastObjective={lastObjective}
                    currentTask={currentTask}
                    nextTask={nextTask}
                    nextIsModule={nextIsModule}
                    currentIsModule={currentIsModule}
                    learningJourney={userLearningJourney + ""}
                    userMainId={userMainId}
                    userMainToken={userMainToken}
                    lastCourse={lastCourse}
                    nextCourse={nextCourse}
                    currentCourse={currentCourse}
                    isLastModule={isLastModule}
                  />
                </Backdrop>
              ) : null
            ) : screenPhase === "congratulations" && imgClicked === true ? (
              <CertificationPopup
                imgClicked={imgClicked}
                lastObjective={lastObjective}
                learningJourney={""}
                courseTitle={courseTitle}
                lastCourse={lastCourse}
                totalCourse={totalCourse}
                completedLength={completedLength}
              />
            ) : null}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex w-full h-screen justify-center items-center">
      <LoadingSpinner />
    </div>
  );
}

export default Quizbackground;
