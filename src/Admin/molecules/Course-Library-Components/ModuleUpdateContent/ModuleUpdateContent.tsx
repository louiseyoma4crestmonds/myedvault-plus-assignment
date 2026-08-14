import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import axios from "axios";
import Button from "@/admin/atoms/Button";

import LearningJourneyNavBar from "@/admin/atoms/LearningJourneyItems/LearningJourneyNavBar";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";

import { ModuleObjectType } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import {
  deleteSelectedTask,
  updateContentAndQuiz,
  UpdateQuizQuestionMain,
} from "src/pages/api/course-manager";
import { processFileSize } from "src/services/utilities/processFileSize";
import { getUploadTimeLeft } from "src/services/utilities/getUploadTimeLeft";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";

import { QuestionArray } from "./ModuleUpdateContent.type";
import Backdrop from "../../Backdrop";
import AddContent from "../../CourseManagerComponents/AddContent";
import styles from "./ModuleUpdateContent.module.css";

type TaskUpdateBackgroundProp = {
  isMobile: boolean;
  taskDetail: any;
  quizQuestions: any;
  userDetails: any;
  setQuizQuestions: (arg: []) => void;
  refreshContent: () => void;
  setTrialText: (arg: any) => void;
};

function ModuleUpdateContent(props: TaskUpdateBackgroundProp): JSX.Element {
  const {
    isMobile,
    taskDetail,
    quizQuestions,
    userDetails,
    setQuizQuestions,
    refreshContent,
    setTrialText,
  } = props;
  const { data: session } = useSession();

  const [pageIndex, setPageIndex] = useState(1);

  console.log("testing task detailrrrrrrrrrrrrrKKKK", pageIndex);

  const [navColorSet, setNavColorSet] = useState([
    "text-[#7b7b7b] border-none font-normal",
    "text-[#4856DD] border-b-2 border-b-[#4856DD]  font-medium",
    "text-[#7b7b7b] border-none font-normal",
    "text-[#7b7b7b] border-none font-normal",
  ]);

  const [videoProgress, setVideoProgress] = useState(0);
  const [videoUploadTimeLeft, setVideoUploadTimeLeft] = useState(0);
  const [videoAlreadyUploaded, setVideoAlreadyUploaded] = useState(0);
  const [videoUpload, setVideoUpload] = useState<File>();
  const [videoFileSize, setVideoFileSize] = useState<string>("");
  const [uploadedFileName] = useState("undefined");
  const [uploading, setUploading] = useState(false);

  console.log(videoFileSize);

  // useEffect(() => {
  //   setComponentTitle("Introduction to Agile");
  // }, []);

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
    setPageIndex(index);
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

  const [uploadedFile, setUploadedFile] = useState<any>(
    taskDetail.taskWithModule === true
      ? {
          name: taskDetail.task_details[0]?.module_content[0]?.title,
          type: taskDetail.task_details[0]?.module_content[0]?.content_type,
          size: taskDetail.task_details[0]?.module_content[0]?.content_size,
        }
      : {
          name: taskDetail.task_details[0]?.content[0]?.title,
          type: taskDetail.task_details[0]?.content[0]?.content_type,
          size: taskDetail.task_details[0]?.content[0]?.content_size,
        }
  );
  const [displaySuccessful, setDisplaySucessful] = useState(false);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [moduleObject, setModuleObject] = useState<ModuleObjectType[]>([]);

  const [allQuestions, setAllQuestions] = useState<QuestionArray[]>([]);
  const [taskTitle, setTaskTitle] = useState(
    taskDetail.taskWithModule
      ? taskDetail.task_details[0].task.title
      : taskDetail.task_details[0].task.title
  );

  const [taskTitleInitial] = useState(
    taskDetail.taskWithModule
      ? taskDetail.task_details[0].task.title
      : taskDetail.task_details[0].task.title
  );

  const [taskPosition, setTaskPosition] = useState(
    taskDetail.task_details[0].task.position
  );
  const [taskPositionInitial] = useState(
    taskDetail.task_details[0].task.position
  );

  console.log(taskPosition, uploadedFile);

  const [contentTitle, setContentTitle] = useState(
    taskDetail.taskWithModule
      ? taskDetail.task_details[0].task.title
      : taskDetail.task_details[0].task.title
  );
  const [contentUrl] = useState("");
  const [contentType, setContentType] = useState("");
  const [contentPosition4Module, setContentPosition4Module] = useState("");
  const [contentDuration4Module, setContentDuration4Module] = useState("");

  console.log(contentType);

  const [contentTitleIsEmpty] = useState(false);
  const [contentPositionIsEmpty] = useState(false);
  // const [contentDurationIsEmpty] = useState(false);

  // state for add quiz component/////// title duration passmark coinreward
  // const [quizTitle, setQuizTitle] = useState("");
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

  // const [quizTitleIsEmpty, setQuizTitleIsEmpty] = useState(false);
  const [quizDurationIsEmpty] = useState(false);
  const [quizPassMarkIsEmpty] = useState(false);
  const taskIsWithModule = taskDetail.taskWithModule;
  // const [currentModuleQuestions, setCurrentModuleQuestions] = useState<QuestionArray[]>([])
  const [currentModuleQuestions, setCurrentModuleQuestions] =
    useState<any[]>(quizQuestions);

  const [quizAdded, setQuizAdded] = useState(
    taskDetail?.task_details[0].has_quiz
  );
  const quizAddedInitial = taskDetail?.task_details[0].has_quiz;
  const [displayDelete, setDisplayDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [displayDeleteSuccessful, setDisplayDeleteSuccessful] = useState(false);

  const handleCloseProcess = () => {
    setDisplaySucessful(false);
    setDisplayDeleteSuccessful(false);
  };

  const [showDiscardChanges, setShowDiscardChanges] = useState(true);

  const checkChanges = () => {
    console.log("yhjkx", quizPassMark, "<<<<<<", quizPassMarkInitial);
    if (
      localStorage.getItem("fileSelected") !== "file" &&
      quizAddedInitial === quizAdded &&
      quizPassMarkInitial === quizPassMark &&
      quizDurationInitial === quizDuration
    ) {
      setShowDiscardChanges(true);
    } else {
      setShowDiscardChanges(false);
    }
  };

  useEffect(() => {
    checkChanges();
  }, [quizDuration, quizPassMark, quizAdded]);

  // useEffect(() => {
  //   checkChanges();
  // }, [quizDuration]);

  const resetInitials = () => {
    setTaskTitle(taskTitleInitial);
    setTaskPosition(taskPositionInitial);

    setQuizPassMark(
      quizPassMarkInitial === undefined ? "" : quizPassMarkInitial
    );
    setQuizDuration(
      quizDurationInitial === undefined ? "" : quizDurationInitial
    );

    setUploadedFile(
      taskDetail.taskWithModule === true
        ? {
            name: taskDetail.task_details[0]?.module_content[0].title,
            type: taskDetail.task_details[0]?.module_content[0].content_type,
            size: taskDetail.task_details[0]?.module_content[0].content_size,
          }
        : {
            name: taskDetail.task_details[0]?.content[0].title,
            type: taskDetail.task_details[0]?.content[0].content_type,
            size: taskDetail.task_details[0]?.content[0].content_size,
          }
    );

    setShowDiscardChanges(true);
  };

  console.log(resetInitials);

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

  const swictchPage = () => {
    Router.push(
      {
        pathname: "/admin-portal/course-library/course/course-modules",
      },
      "/admin-portal/course-library/course/course-modules"
    );
    // }
  };

  const saveChanges = () => {
    setIsLoading(true);
    const startTime = Date.now();

    if (taskIsWithModule) {
      console.log("moduel with tasl");
    } else {
      updateContentAndQuiz(
        taskDetail.task_details[0].task.id,
        taskTitle,
        contentUrl,
        videoUpload?.type,
        videoUpload?.size,
        contentDuration4Module,
        quizDuration,
        quizPassMark,
        userDetails.userToken,
        quizAdded,
        //  videoUpload,
        videoUpload !== undefined,
        // ? false: !(Object.entries(videoUpload).length === 3),
        userDetails.tenent,
        userDetails.tenant_id,
        session?.user.user.token.token.email,
        `${videoUpload?.name}`
      ).then(async (contentResponse) => {
        console.log("ggggggggggg", contentResponse);
        console.log("TESTING HAS QUIZ", quizAdded);

        if (quizAdded) {
          UpdateQuizQuestionMain(
            userDetails.userToken,
            quizQuestions,
            contentResponse.data.data.id,
            taskDetail.task_details[0].task.id
          ).then(async () => {
            if (
              contentResponse.data.message ===
              "Content and Quiz updated successfully"
            ) {
              console.log("HAS QUIZ INNNER.....");

              if (videoUpload !== undefined) {
                console.log("VIEO IS UNDEFINED.....");

                const presignedUrl = contentResponse.data.content_presigned_url;

                setUploading(true);

                await axios.put(presignedUrl, videoUpload, {
                  headers: {
                    "Content-Type": videoUpload?.type,
                    // "Content-Type": videoUpload?.type.includes("video")
                    //   ? videoUpload?.type
                    //   : "application/pdf",
                    "Content-Disposition": "inline",
                  },

                  onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round(
                      (progressEvent.loaded * 100) / (progressEvent.total || 1)
                    );
                    //  console.log("????????????",progressEvent.loaded,"MMMMMMMM",progressEvent.total,"VVVVVVVV",progressEvent.progress)
                    const fileUploaded: any = processFileSize(
                      progressEvent.loaded
                    );
                    setVideoAlreadyUploaded(fileUploaded);
                    setVideoProgress(percentCompleted);
                    setVideoUploadTimeLeft(
                      getUploadTimeLeft(
                        startTime,
                        progressEvent.loaded,
                        progressEvent.total || 1
                      )
                    );
                    if (percentCompleted === 100) {
                      setIsLoading(false);
                      // setUploading(false)
                      setDisplaySucessful(true);
                      setTimeout(() => {
                        setDisplaySucessful(false);
                        swictchPage();
                      }, 1300);
                    }
                  },
                });
                // .then(()=>{

                // })
              } else {
                console.log("VIDEO IS NOT UNDEFINED.....");
                setIsLoading(false);
                setDisplaySucessful(true);
                setTimeout(() => {
                  setDisplaySucessful(false);
                  swictchPage();
                }, 1300);
              }
            }
          });
        } else if (videoUpload !== undefined) {
          const presignedUrl = contentResponse.data.content_presigned_url;

          setUploading(true);
          setIsLoading(false);

          await axios
            .put(presignedUrl, videoUpload, {
              headers: {
                "Content-Type": videoUpload?.type.includes("video")
                  ? videoUpload?.type
                  : "application/pdf",
                "Content-Disposition": "inline",
              },

              onUploadProgress: (progressEvent) => {
                const percentCompleted = Math.round(
                  (progressEvent.loaded * 100) / (progressEvent.total || 1)
                );
                //  console.log("????????????",progressEvent.loaded,"MMMMMMMM",progressEvent.total,"VVVVVVVV",progressEvent.progress)
                const fileUploaded: any = processFileSize(progressEvent.loaded);
                setVideoAlreadyUploaded(fileUploaded);
                setVideoProgress(percentCompleted);
                setVideoUploadTimeLeft(
                  getUploadTimeLeft(
                    startTime,
                    progressEvent.loaded,
                    progressEvent.total || 1
                  )
                );
              },
            })
            .then(() => {
              setUploading(false);
              setDisplaySucessful(true);
              setTimeout(() => {
                setDisplaySucessful(false);
                swictchPage();
              }, 1300);
            });
        } else {
          setIsLoading(false);
          setDisplaySucessful(true);
          setTimeout(() => {
            setDisplaySucessful(false);
            swictchPage();
          }, 1300);
        }
      });
    }
  };

  console.log(saveChanges);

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

          <div className="pb-10 ">
            {
              <div className="w-full mt-4 phone:px-2 ">
                <AddContent
                  mode="Edit"
                  contentTitle={contentTitle}
                  setContentTitle={setContentTitle}
                  setContentType={setContentType}
                  contentPosition4Module={contentPosition4Module}
                  setContentPosition4Module={setContentPosition4Module}
                  // contentDuration4Module={contentDuration4Module}
                  setContentDuration4Module={setContentDuration4Module}
                  contentTitleIsEmpty={contentTitleIsEmpty}
                  contentPositionIsEmpty={contentPositionIsEmpty}
                  // contentDurationIsEmpty={contentDurationIsEmpty}
                  taskIsWithModule={taskIsWithModule}
                  questionNumber={questionNumber}
                  setQuestionNumber={setQuestionNumber}
                  allQuestions={allQuestions}
                  setAllQuestions={setAllQuestions}
                  quizDuration={quizDuration}
                  quizPassMark={quizPassMark}
                  setQuizDuration={setQuizDuration}
                  setQuizPassMark={setQuizPassMark}
                  quizDurationIsEmpty={quizDurationIsEmpty}
                  quizPassMarkIsEmpty={quizPassMarkIsEmpty}
                  setQuizAdded={setQuizAdded}
                  moduleObject={moduleObject}
                  currentModuleQuestions={currentModuleQuestions}
                  setCurrentModuleQuestions={setCurrentModuleQuestions}
                  taskDetail={taskDetail}
                  quizQuestions={quizQuestions}
                  setQuizQuestions={setQuizQuestions}
                  userDetails={userDetails}
                  setModuleObject={setModuleObject}
                  refreshContent={refreshContent}
                  quizAdded={quizAdded}
                  isMobile={isMobile}
                  updateDiscardChanges={checkChanges}
                  setShowDiscardChanges={setShowDiscardChanges}
                  uploading={uploading}
                  videoUploadTimeLeft={videoUploadTimeLeft}
                  videoAlreadyUploaded={videoAlreadyUploaded}
                  videoProgress={videoProgress}
                  videoUpload={videoUpload}
                  setVideoUpload={setVideoUpload}
                  setVideoFileSize={setVideoFileSize}
                  uploadedFileName={uploadedFileName}
                />
              </div>
            }

            {!taskIsWithModule && (
              <div className={styles.buttomArea}>
                <div className="phone:w-full phone:mt-2">
                  <Button
                    variant="secondaryRed500"
                    width={isMobile ? "full" : "normal"}
                    onClick={() => {}}
                  >
                    <p className="py-1 w-full">Delete</p>
                  </Button>
                </div>
                <div className="flex phone:flex-col-reverse   items-center phone:w-full">
                  <div className="w-fit phone:w-full phone:mt-2 mr-[8px] phone:mr-0">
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModuleUpdateContent;
