import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Router, { useRouter } from "next/router";
import VideoPage from "src/Candidate/atoms/VideoPage";
import DocumentPage from "@/admin/atoms/DocumentPage";
import LearningPageLayout from "src/Candidate/layouts/LearningPageLayout";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";

import { getSessionDetails } from "src/pages/api/user";
import {
  getCourseStatus,
  getModuleContent,
  getTaskDetailById,
  getUserId,
  getUserTaskNModule,
  updateUserCourseStatus,
  updateUserModuleStatus,
  updateUserNextCourse,
  updateUserTaskStatus,
} from "src/pages/api/course-manager";
import { getUserNote } from "src/pages/api/user-objectives";

function LearningPage(): JSX.Element {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [nextTitle] = useState("");
  const [contentType, setContentType] = useState("VIDEO");
  const [contentData, setContentData] = useState("");
  const [objectiveId] = useState("");
  const [contentLoaded, setContentLoaded] = useState(false);
  const [currentTask, setCurrentTask] = useState<any>();
  const [pageReady, setPageReady] = useState(false);
  const [userNotes, setUserNotes] = useState([]);
  const [hasQuiz, setHasQuiz] = useState(false);

  console.log(updateUserNextCourse);

  const [currentIsModule, setCurrentIsModule] = useState(false);
  const [lastObjective, setLastObjective] = useState(false);
  const [nextTask, setNextTask] = useState<any>();
  const [nextIsModule, setNextIsModule] = useState(false);
  const [userMainId, setUserMainId] = useState(0);
  const [userMainToken, setUserMainToken] = useState("");

  const [nextCourse, setNextCourse] = useState<any>([]);

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  const getUserNotes = (email1: string, token1: string) => {
    getUserNote(email1, token1).then((userNoteResponse) => {
      // console.log("userNoteResponse.data.data", userNoteResponse.data);
      setUserNotes(userNoteResponse?.data.data);
      // setPageReady(true);
      setContentLoaded(true);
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
      } else {
        getUserId(
          response.user.user.token.token.email,
          response.user.user.token.token.userToken
        ).then((userIdResponse) => {
          //     console.log("userIdResponse..........", userIdResponse);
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

              courseResponse.data.courses.forEach(
                (courseCheck: any, course_index: number) => {
                  //   if (courseCheck.course_status === "IN PROGRESS") {

                  //  console.log("CHECK COURSEFFFFFFFFF",courseCheck,completedLength1,"df",totalCourse1)

                  if (
                    courseCheck.id ===
                    localStorage.getItem("candidate-courseId")
                  ) {
                    if (!(completedLength1 === totalCourse1 - 1)) {
                      setNextCourse(
                        courseResponse.data.courses[course_index + 1]
                      );

                      console.log(
                        "CHECKING NEXT COURSEFFFFFFF",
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

              userTaskNModuleResponse.data.data.forEach(
                (userTask: any, taskIndex: number) => {
                  if (userTask.data.task.progress_status === "IN PROGRESS") {
                    //  console.log("task in progress>>>>>>>>>", userTask.data);

                    if (userTask.data.task.has_children) {
                      userTask.data.module.forEach(
                        (module: any, moduleIndex: number) => {
                          if (module.progress_status === "IN PROGRESS") {
                            getModuleContent(
                              module.id,
                              response?.user.user.token.token.userToken
                            ).then((moduleContentResponse: any) => {
                              console.log(
                                "moduleContentResponse",
                                moduleContentResponse
                              );

                              setContentData(
                                moduleContentResponse.data.data.content_url
                              );

                              setContentType("VIDEO");
                              setHasQuiz(moduleContentResponse.data.has_quiz);

                              getUserNotes(
                                response.user.user.token.token.email,
                                response.user.user.token.token.userToken
                              );
                            });

                            setCurrentTask(module);
                            // console.log("testing module???????????????????", (taskIndex >=
                            //     userTaskNModuleResponse.data.data.length - 1 &&
                            //   moduleIndex >= userTask.data.module.length - 1));
                            setCurrentIsModule(true);
                            // setHasQuiz(module.module_quiz[0].duration !== "");
                            if (
                              taskIndex >=
                                userTaskNModuleResponse.data.data.length - 1 &&
                              moduleIndex >= userTask.data.module.length - 1
                            ) {
                              setLastObjective(true);
                            } else {
                              setLastObjective(false);

                              if (
                                moduleIndex >=
                                userTask.data.module.length - 1
                              ) {
                                if (
                                  userTaskNModuleResponse.data.data[
                                    taskIndex + 1
                                  ].data.task.has_children
                                ) {
                                  setNextTask(
                                    userTaskNModuleResponse.data.data[
                                      taskIndex + 1
                                    ].data.module[0]
                                  );
                                  setNextIsModule(true);
                                  //  console.log("//////////////////");
                                } else {
                                  setNextTask(
                                    userTaskNModuleResponse.data.data[
                                      taskIndex + 1
                                    ].data.task
                                  );
                                  setNextIsModule(false);
                                  //  console.log(",,,,,,,,,,,,,,,,,");
                                }
                              } else {
                                // console.log("ggggggggggggggg");

                                setNextTask(
                                  userTask.data.module[moduleIndex + 1]
                                );
                                setNextIsModule(true);
                              }
                            }

                            //  this will be load module questions
                          }
                        }
                      );
                      setPageReady(true);
                    } else {
                      console.log(
                        "userTask.data????????????????????????",
                        userTask.data.task
                      );

                      // const taskIdMain =
                      //   localStorage.getItem("client-taskId") ||
                      //   router.query.taskId;

                      const taskIdMain = userTask.data.task.id;

                      // console.log(
                      //   "MAIN TASK ID",
                      //   localStorage.getItem("client-taskId"),
                      //   "kkk",
                      //   router.query.taskId
                      // );
                      getTaskDetailById(
                        Number(taskIdMain),
                        response?.user.user.token.token.userToken
                      ).then((taskResponse) => {
                        console.log(
                          "testing task response",
                          taskResponse,
                          taskIdMain
                        );
                        //    setCurrentTask(taskResponse?.data.task_details[0].task);

                        if (taskResponse?.data?.taskWithModule) {
                          setContentData(
                            taskResponse?.data.task_details[0]
                              ?.module_content[0]?.content_url
                          );
                        } else {
                          setContentData(
                            taskResponse?.data.task_details[0]?.content[0]
                              ?.content_url
                          );
                        }
                        // console.log(";;;;;;;;;;",taskResponse)
                        // setHasQuiz(
                        //   taskResponse?.data.taskWithModule === true
                        //     ? taskResponse?.data.task_details[0]?.module_quiz
                        //         .length > 0
                        //     : taskResponse?.data.task_details[0]?.quiz.length >
                        //         0
                        // );
                        setHasQuiz(
                          taskResponse?.data.taskWithModule === true
                            ? taskResponse?.data.task_details[0]?.module_quiz
                                .length > 0
                            : taskResponse?.data.task_details[0]?.has_quiz
                          // : taskResponse?.data.task_details[0]?.has_quiz
                        );

                        setContentType("VIDEO"); // taskResponse.data.task_details[0].content.content_type

                        getUserNotes(
                          response.user.user.token.token.email,
                          response.user.user.token.token.userToken
                        );
                      });

                      setCurrentTask(userTask.data.task);
                      setCurrentIsModule(false);
                      if (
                        taskIndex >=
                        userTaskNModuleResponse.data.data.length - 1
                      ) {
                        setLastObjective(true);
                      } else {
                        setLastObjective(false);
                        //  console.log(";;;;;;;;;;;;;",userTaskNModuleResponse.data.data[taskIndex+1].data)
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
                      //  console.log("userTask.............", userTask);
                      setHasQuiz(userTask.data.task.task_quiz.length > 0);
                      setPageReady(true);
                    }
                  }
                }
              );
            });
          }
        });

        // const taskIdMain =
        //   localStorage.getItem("client-taskId") || router.query.taskId;

        //   console.log("MAIN TASK ID",localStorage.getItem("client-taskId"),"kkk",router.query.taskId)
        // getTaskDetailById(
        //   Number(taskIdMain),
        //   response?.user.user.token.token.userToken
        // ).then((taskResponse) => {
        //     console.log("testing task response", taskResponse);
        //   //    setCurrentTask(taskResponse?.data.task_details[0].task);

        //   if (taskResponse?.data?.taskWithModule) {
        //     setContentData(
        //       taskResponse?.data.task_details[0]?.module_content[0]?.content_url
        //     );
        //   } else {
        //     setContentData(
        //       taskResponse?.data.task_details[0]?.content[0]?.content_url
        //     );
        //   }
        //   // console.log(";;;;;;;;;;",taskResponse)
        //   setHasQuiz(
        //     taskResponse?.data.taskWithModule === true
        //       ? taskResponse?.data.task_details[0]?.module_quiz.length > 0
        //       : taskResponse?.data.task_details[0]?.quiz.length > 0
        //   );

        //   setContentType("VIDEO"); // taskResponse.data.task_details[0].content.content_type

        //   getUserNotes(
        //     response.user.user.token.token.email,
        //     response.user.user.token.token.userToken
        //   );
        // });
      }
    });
  }, []);

  const loadNextObjective = () => {
    localStorage.setItem("candidateStage", "intro");
    Router.push(
      {
        pathname: "/candidate/quiz-intropage/quiz-background",
        query: {
          stage: "intro",
          quizState: "intro",
          quizTitle: router.query.quizTitle,
        },
      },
      "/candidate/quiz-intropage/quiz-background"
    );
  };

  const backToQuiz = () => {
    localStorage.setItem("quizState", "");
    Router.push(
      {
        pathname: "/candidate/quiz-intropage/quiz-background",
        query: {
          quizState: "",
        },
      },
      "/candidate/quiz-intropage/quiz-background"
    );
  };

  function updateProgressState() {
    // console.log("lastObjective=",lastObjective,"currentIsModule=",currentIsModule)
    if (lastObjective === true) {
      if (currentIsModule) {
        updateUserModuleStatus(
          currentTask.user_course_id,
          userMainId,
          currentTask.task_id,
          currentTask.id,
          "COMPLETED",
          userMainToken
        ).then(() => {
          updateUserCourseStatus(
            currentTask.user_course_id,
            userMainId,
            "COMPLETED",
            userMainToken
          ).then(() => {
            updateUserTaskStatus(
              currentTask.user_course_id,
              userMainId,
              currentTask.task_id,
              "COMPLETED",
              userMainToken
            ).then(() => {
              //   console.log("first flowwwwwwwww",taskResponse11)

              // updateUserNextCourse(
              //   nextCourse.id,
              //   nextCourse.course.id,
              //   "IN PROGRESS",
              //   userMainToken
              // ).then(() => {});

              localStorage.setItem("candidateStage", "congratulations");
              Router.push(
                {
                  pathname: "/candidate/quiz-intropage/quiz-background",
                  query: {
                    stage: "congratulations",
                    quizState: "congratulations",
                    quizTitle: router.query.quizTitle,
                  },
                },
                "/candidate/quiz-intropage/quiz-background"
              );

              // Router.push(
              //   {
              //     pathname: "/candidate/learningJourney",
              //     query: {
              //       stage: "quiz",
              //     },
              //   },
              //   "/candidate/learningJourney"
              // );
            });
          });
        });
      } else {
        updateUserTaskStatus(
          currentTask.user_course_id,
          userMainId,
          currentTask.id,
          "COMPLETED",
          userMainToken
        ).then(() => {
          //   console.log("fffffffffff", updateResponse);
          updateUserCourseStatus(
            currentTask.user_course_id,
            userMainId,
            "COMPLETED",
            userMainToken
          ).then(() => {
            console.log("second flowwwwwwwwwww", nextCourse);

            // updateUserNextCourse(
            //   nextCourse.id,
            //   nextCourse.course.id,
            //   "IN PROGRESS",
            //   userMainToken
            // ).then(() => {
            //   //   console.log("courseUpdateResponse", courseUpdateResponse);
            // });

            localStorage.setItem("candidateStage", "congratulations");
            Router.push(
              {
                pathname: "/candidate/quiz-intropage/quiz-background",
                query: {
                  stage: "congratulations",
                  quizState: "congratulations",
                  quizTitle: router.query.quizTitle,
                },
              },
              "/candidate/quiz-intropage/quiz-background"
            );
          });
        });
      }

      // setScreenPhase("congratulations");
    } else if (currentIsModule) {
      //   console.log("ttttttt", currentTask);
      updateUserModuleStatus(
        currentTask.user_course_id,
        userMainId,
        currentTask.task_id,
        currentTask.id,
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
              nextTask.course_detail_id,
              userMainId,
              nextTask.task_id,
              nextTask.id,
              "IN PROGRESS",
              userMainToken
            ).then(() => {
              loadNextObjective();
            });
          });
        } else {
          updateUserTaskStatus(
            currentTask.user_course_id,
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
              loadNextObjective();
            });
          });
        }
      });
    } else {
      //    console.log("currentTask", currentTask);
      updateUserTaskStatus(
        currentTask.user_course_id,
        userMainId,
        currentTask.id,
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
              //    console.log("module update response", moduleUpdateResponse);
              loadNextObjective();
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
            loadNextObjective();
          });
        }
      });
    }
  }

  const startQuiz = () => {
    //   console.log(nextTask, "dddd", lastObjective, currentTask);
    if (hasQuiz) {
      localStorage.setItem("quizState", "quiz");
      localStorage.setItem("candidateStage", "quiz");
      Router.push(
        {
          pathname: "/candidate/quiz-intropage/quiz-background",
          query: {
            stage: "quiz",
            quizState: "quiz",
            quizTitle: router.query.quizTitle,
          },
        },
        "/candidate/quiz-intropage/quiz-background"
      );
    } else {
      localStorage.setItem("quizState", "intro");
      localStorage.setItem("candidateStage", "intro");

      updateProgressState();

      // Router.push(
      //   {
      //     pathname: "/candidate/learningJourney",
      //     query: {
      //       stage: "quiz",
      //       quizState: "quiz",
      //       quizTitle: router.query.quizTitle,
      //     },
      //   },
      //   "/candidate/learningJourney"
      // );
    }
  };

  if (pageReady) {
    return (
      <LearningPageLayout
        userNotes={userNotes}
        title={currentTask?.title}
        nextTitle={nextTitle}
        backToQuiz={backToQuiz}
        startQuiz={startQuiz}
        currentTaskId={currentIsModule ? currentTask?.task_id : currentTask?.id}
        hasQuiz={hasQuiz}
        lastObjective={lastObjective}
      >
        {contentType === "VIDEO" && contentLoaded === true ? (
          <VideoPage contentBody={contentData} />
        ) : contentType === "DOCUMENT" && contentLoaded === true ? (
          <DocumentPage
            userToken={session?.user.user.token.token.userToken}
            learningObjectId={objectiveId + ""}
          />
        ) : (
          <div className="flex w-full h-screen justify-center items-center">
            <LoadingSpinner />
          </div>
        )}
      </LearningPageLayout>
    );
  }
  return <div />;
}

export default LearningPage;
