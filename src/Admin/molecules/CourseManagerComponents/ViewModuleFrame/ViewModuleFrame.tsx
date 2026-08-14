import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
// import { useDropzone } from "react-dropzone";
import Button from "@/admin/atoms/Button";
import ModuleQuizEditAndDeleteFrame from "@/admin/atoms/ModuleQuizEditAndDeleteFrame";
import ToggleSwitch from "@/admin/atoms/ToggleSwitch";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import {
  deleteModuleQuestion,
  deleteSelectedUserTask,
  updateModuleContentAndQuiz,
  UpdateModuleQuizQuestionBatch,
} from "src/pages/api/course-manager";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
// import CourseManagementFileUploader from "@/admin/organisms/CourseManagementFileUploader";
import DurationPicker from "@/admin/atoms/DurationPicker";
import FileUploadCourseLibrary from "@/admin/organisms/FileUploadCourseLibrary";
import { processFileSize } from "src/services/utilities/processFileSize";

import { getUploadTimeLeft } from "src/services/utilities/getUploadTimeLeft";
import ToolTip from "@/admin/atoms/ToolTip";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";
import Backdrop from "../../Backdrop";
import AddQuestionModal from "../../AddQuestionModal";
import { QuestionArray } from "../AddQuestions/AddQuestions.type";
import { ViewModuleFrameProp } from "./ViewModuleFrame.type";
import styles from "./ViewModuleFrame.module.css";

// import FileUploadCourseLibrary from "@/admin/organisms/FileUploadCourseLibrary";

function ViewModuleFrame(props: ViewModuleFrameProp): JSX.Element {
  const {
    index,
    moduleInstance,
    mode,
    quiz,
    content,
    quizQuestions,
    currentModuleQuestions,
    setCurrentModuleQuestions,
    setQuizQuestions,
    userDetails,
    removeSelectedModule,
    refreshContent,
    taskDetail,
    isMobile,
    setShowDiscardChanges,
    moduleFiles,
  } = props;

  const { data: session } = useSession();
  console.log(
    "module instance1111111111111hhh1........",
    currentModuleQuestions,
    mode
  );

  const [videoProgress, setVideoProgress] = useState(0);
  const [videoUploadTimeLeft, setVideoUploadTimeLeft] = useState(0);
  const [videoAlreadyUploaded, setVideoAlreadyUploaded] = useState(0);
  const [videoUpload, setVideoUpload] = useState<File>();
  const [videoFileSize, setVideoFileSize] = useState<string>("");
  const [uploadedFileName] = useState("undefined");
  const [uploading, setUploading] = useState(false);

  // console.log("QUIZZZZZZZZZZ", quiz);

  console.log(videoFileSize, uploadedFileName);

  const [quizAdded, setQuizAdded] = useState(
    mode === "Edit" ? quiz?.has_quiz : false
  );

  const fileObject = {
    name: content?.title,
    type: content?.content_type,
    size: content?.content_size,
  };
  // const fileObject =
  //   mode === "Edit"
  //     ? {
  //         name: content?.title,
  //         type: content?.content_type,
  //         size: content?.content_size,
  //       }
  //     : "";

  //  console.log("MODULE OBJECT",fileObject)

  const [currentModuleQuestionsMain, setCurrentModuleQuestionsMain] =
    useState<any>(currentModuleQuestions);
  const [displayModuleModal, setDisplayModuleModal] = useState(false);
  const [displayDeleteSuceessful, setDisplayDeleteSuccessful] = useState(false);
  const [displaySaveSuceessful, setDisplaySaveSuccessful] = useState(false);
  const [editMode, setEditMode] = useState(true);
  // const [questionEditMode, setQuestionEditMode] = useState(false);
  const [editIndex, setEditIndex] = useState(0);
  const [displayDeleteQuestions, setDisplayDeleteQuestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [questionId, setQuestionId] = useState(0);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [allQuestions, setAllQuestions] = useState<QuestionArray[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState(0);

  // const { getRootProps, getInputProps } = useDropzone();

  const [quizDuration, setQuizDuration] = useState(
    mode === "New" ? moduleInstance.quizDetail.quizDuration : quiz?.duration
  );
  const initialQuizDuration =
    mode === "New" ? moduleInstance.quizDetail.quizDuration : quiz?.duration;

  const [quizPassMark, setQuizPassMark] = useState(
    mode === "New" ? moduleInstance.quizDetail.quizPassMark : quiz?.pass_mark
  );
  const initialQuizPassMark =
    mode === "New" ? moduleInstance.quizDetail.quizPassMark : quiz?.pass_mark;
  const [quizPassMarkIsEmpty] = useState(false);
  const [taskIsWithModule] = useState(true);
  const [rotate, setRotate] = useState(false);
  const [toggleState, setToggleState] = useState(
    mode === "Edit" ? quiz?.has_quiz : moduleInstance.hasQuiz.state
  );

  const intialToggleState =
    mode === "Edit" ? quiz?.has_quiz : moduleInstance.hasQuiz.state;
  const [moduleTitle, setModuleTitle] = useState(
    mode === "New" ? moduleInstance.moduleDetails.title : moduleInstance.title
  );
  const [initialModuleTitle, setInitialModuleTitle] = useState(
    mode === "New" ? "" : moduleInstance.title
  );
  const [moduleTitleIsEmpty] = useState(false);

  const [contentPosition4Module] = useState(
    mode === "New"
      ? moduleInstance.moduleDetails.position
      : moduleInstance.position
  );
  const [initialContentPosition4Module, setInitialContentPosition4Module] =
    useState(mode === "New" ? "" : moduleInstance.position);
  // const [contentPositionIsEmpty] = useState(false);
  const [contentDuration4Module, setContentDuration4Module] = useState(
    mode === "New"
      ? moduleInstance.moduleDetails.duration
      : moduleInstance.duration
  );

  console.log(
    "module instance2222222222222........",
    currentModuleQuestionsMain
  );

  const [initialContentDuration4Module, setInitialContentDuration4Module] =
    useState(mode === "New" ? "" : moduleInstance.duration);

  console.log(
    setInitialContentDuration4Module,
    setInitialContentPosition4Module,
    setInitialModuleTitle
  );

  const deleteSuccessful = () => {
    setDisplayDeleteSuccessful(false);
  };

  const deleteModule = () => {
    if (mode === "New") {
      if (removeSelectedModule) {
        removeSelectedModule(index);
        setDisplayModuleModal(false);
      }
    } else {
      console.log("BBBBBBBB");
      setDisplayModuleModal(false);
      setIsLoading(true);
      deleteSelectedUserTask(
        selectedTaskId,
        taskDetail.id,
        userDetails.userToken
      ).then(() => {
        setIsLoading(false);
        setDisplayDeleteSuccessful(true);
        if (removeSelectedModule) {
          removeSelectedModule(index);
        }
        if (refreshContent) {
          refreshContent();
        }
        setTimeout(() => {
          deleteSuccessful();
        }, 1300);
      });
    }
  };

  const saveSuccessful = () => {
    setDisplaySaveSuccessful(false);
  };

  const deleteQuestionMain = () => {
    setDisplayDeleteQuestions(false);
    setIsLoading(true);
    console.log("???????????????", currentModuleQuestionsMain);
    deleteModuleQuestion(questionId, userDetails.userToken).then(() => {
      setCurrentModuleQuestionsMain(
        currentModuleQuestionsMain.filter(
          (question: any) => question.id !== questionId
        )
      );
      setIsLoading(false);
    });
  };

  // const [uploadedFile, setUploadedFile] = useState<any>();

  const [disabelSubmit, setDisableSubmit] = useState(true);

  const checkChanges = () => {
    console.log(".juvhb,yuvjh", intialToggleState, quizAdded);
    if (setShowDiscardChanges) {
      if (
        moduleTitle !== initialModuleTitle ||
        contentDuration4Module !== initialContentDuration4Module ||
        contentPosition4Module !== initialContentPosition4Module ||
        localStorage.getItem("fileSelected") !== "file" ||
        intialToggleState === quizAdded ||
        quizDuration !== initialQuizDuration ||
        quizPassMark !== initialQuizPassMark
      ) {
        setShowDiscardChanges(false);
        setDisableSubmit(false);
      } else {
        setShowDiscardChanges(true);
        setDisableSubmit(true);
      }
    }
    // if(mode !== "New"  && localStorage.getItem("fileSelected") === "file"){
    //   setDisableSubmit(false)
    // }
    // else{
    //   setDisableSubmit(true)
    // }
  };

  useEffect(() => {
    if (quizDuration === initialQuizDuration) {
      setDisableSubmit(true);
    } else {
      setDisableSubmit(false);
    }
  }, [quizDuration]);

  const deleteModuleQuiz = (
    questionIndex: number,
    questionIdUpdate: number
  ) => {
    console.log(questionIndex);
    setQuestionId(questionIdUpdate);
    setDisplayDeleteQuestions(true);
  };
  const [displayQuestionModal, setDisplayQuestionModal] = useState(false);
  const viewModuleQuestion = (
    questionIndex: number,
    questionIdUpdate: number
  ) => {
    if (taskIsWithModule) {
      setEditIndex(questionIndex);
      const targetQuestion = quizQuestions.filter(
        (questionFilter: any) => questionFilter.id === questionIdUpdate
      );

      setCurrentModuleQuestions([
        {
          id: targetQuestion[0].id,
          question: targetQuestion[0].question,
          option1: targetQuestion[0].option_1,
          option2: targetQuestion[0].option_2,
          option3: targetQuestion[0].option_3,
          option4: targetQuestion[0].option_4,
          option_is_boolean: targetQuestion[0].option_is_boolean,
          correct_option: targetQuestion[0].correct_option,
        },
      ]);
    } else {
      const targetQuestion = quizQuestions.filter(
        (questionFilter: any) => questionFilter.id === questionIdUpdate
      );

      setCurrentModuleQuestions([
        {
          id: targetQuestion[0].id,
          question: targetQuestion[0].question,
          option1: targetQuestion[0].option_1,
          option2: targetQuestion[0].option_2,
          option3: targetQuestion[0].option_3,
          option4: targetQuestion[0].option_4,
          option_is_boolean: targetQuestion[0].option_is_boolean,
          correct_option: targetQuestion[0].correct_option,
        },
      ]);
    }
    setEditMode(true);
    setDisplayQuestionModal(true);
  };

  const updateModuleInstance = () => {
    console.log("HAS QUIZZZZZZ", quizAdded);
    setIsLoading(true);
    const startTime = Date.now();
    updateModuleContentAndQuiz(
      moduleInstance.id,
      quiz?.id,
      content.id,

      moduleTitle,
      contentPosition4Module,
      contentDuration4Module,

      moduleTitle,
      quizDuration,
      quizPassMark,

      moduleTitle,
      videoUpload?.type,
      // content.content_type,
      content.content_url,
      quizAdded === undefined ? false : quizAdded,
      userDetails.userToken,
      videoUpload,
      videoUpload !== undefined,
      userDetails.tenent,
      userDetails.tenant_id,
      session?.user.user.token.token.email
    ).then(async (moduleUpdateResponse) => {
      console.log("XXXXXXXXXXX", videoUpload);

      console.log("module quiz respionse....", moduleUpdateResponse);

      if (quizAdded) {
        UpdateModuleQuizQuestionBatch(
          userDetails.userToken,
          currentModuleQuestionsMain,
          moduleInstance.id,
          moduleInstance.task
        );
      }
      // .then(async () => {

      // });
      console.log("VIEO IS UNDEFINED.....", videoUpload);
      if (videoUpload !== undefined) {
        const presignedUrl = moduleUpdateResponse.data.content_presigned_url;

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
            if (percentCompleted === 100) {
              setIsLoading(false);
              setUploading(false);
              setDisableSubmit(true);
              if (refreshContent) {
                refreshContent();
              }
              setDisplaySaveSuccessful(true);
              setTimeout(() => {
                setDisplaySaveSuccessful(false);
              }, 1300);
            }
          },
        });
        // .then(()=>{

        // })
      } else {
        console.log("VIDEO IS NOT UNDEFINED.....");
        setIsLoading(false);
        if (refreshContent) {
          refreshContent();
        }
        setDisplaySaveSuccessful(true);
        setTimeout(() => {
          setDisplaySaveSuccessful(false);
        }, 1300);
      }
    });
  };

  // useEffect(()=>{
  //   // if(mode!=="New"){
  //     setModuleExtractedFile(getFileObject(content.content_url, "test",userDetails.userToken))
  //  // }
  // },[])

  // const [moduleExtractedFile, setModuleExtractedFile] = useState<any>()
  // async function getFileObject(url:string, filename:string,token:string){
  //   const response = await fetch(url, {
  //     headers: { Authorization: `Token ${token}` },
  //   });
  //   const data = await response.blob();
  //   console.log("FILE DETAILS",new File([data],filename,{type:data.type}))
  // //  setModuleExtractedFile(new File([data],filename,{type:data.type}))
  //    return new File([data],filename,{type:data.type});
  // }

  console.log("MMMMMMMMMMMMMMMMMM", currentModuleQuestions);

  return (
    <div className={`${styles.moduleFrame}`}>
      {isLoading && (
        <Backdrop>
          <LoadingState />
        </Backdrop>
      )}
      {displayDeleteSuceessful && (
        <ProcessSuccessfulModal
          closeModal={deleteSuccessful}
          action={"Deleted"}
        />
      )}

      {displaySaveSuceessful && (
        <ProcessSuccessfulModal closeModal={saveSuccessful} action={"Saved"} />
      )}
      {displayModuleModal && (
        <DeleteModal4LearningJourney
          setShowDeleteModal={setDisplayModuleModal}
          deleteCallBack={deleteModule}
          action={"DeleteModuleContent"}
        />
      )}

      {displayQuestionModal && (
        <AddQuestionModal
          questionNumber={questionNumber}
          setQuestionNumber={setQuestionNumber}
          allQuestions={allQuestions}
          setAllQuestions={setAllQuestions}
          setDisplayQuestionModal={setDisplayQuestionModal}
          currentModuleQuestions={
            mode === "New" ? currentModuleQuestions : currentModuleQuestionsMain
          }
          setCurrentModuleQuestions={
            mode === "New"
              ? setCurrentModuleQuestions
              : setCurrentModuleQuestionsMain
          }
          setQuizQuestions={setQuizQuestions}
          editMode={editMode}
          editIndex={editIndex}
          quizQuestions={quizQuestions}
          userDetails={userDetails}
          taskIsWithModule
          moduleInstance={moduleInstance}
          quizPassMark={quizPassMark}
          quizDuration={quizDuration}
        />
      )}

      {displayDeleteQuestions && (
        <DeleteModal4LearningJourney
          setShowDeleteModal={setDisplayDeleteQuestions}
          deleteCallBack={deleteQuestionMain}
          action={"DeleteQuestion"}
        />
      )}
      {taskIsWithModule && (
        <div className={`${styles.dropDownBar} ${rotate ? "mb-2" : "mb-0"}`}>
          <div className={styles.dropDownBarTitle}>Task {index + 1}</div>
          <span
            role="button"
            tabIndex={0}
            onKeyDown={() => {}}
            onClick={() => {
              setRotate(!rotate);
            }}
            id={`arrow-button${index}`}
          >
            <img
              src="/icons/blackArrowdown.svg"
              alt="arrow"
              className={`w-5 h-5 cursor-pointer transition-transform transform  ease-out duration-300  ${
                rotate ? "-rotate-180" : "rotate-0"
              }`}
            />
          </span>
        </div>
      )}

      <div
        className={`${styles.innerFrame} ${
          rotate ? "h-auto pt-10 pb-6 visible" : "h-0 hidden"
        } transition-transform transform  ease-out duration-500`}
      >
        {taskIsWithModule && (
          <div className={styles.innerFrameTitleBar}>
            <div className={styles.innerFrameTitle}>{"Add Task Details"}</div>

            <div
              className="w-8 h-8 ml-4 cursor-pointer"
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
              onClick={() => {
                setSelectedTaskId(moduleInstance.id);
                setDisplayModuleModal(true);

                console.log("DELETEEEEEEE", moduleInstance);
              }}
            >
              <img
                src="/icons/DeleteQuestionIcon.svg"
                width={32}
                height={32}
                alt="delete question"
              />
            </div>
          </div>
        )}

        {taskIsWithModule && (
          <div className="w-[80%] phone:w-full mt-6">
            <div className="w-full">
              <CrestAgileInput
                variant="text"
                height="medium"
                width="full"
                getInputedValue={setModuleTitle}
                value={moduleTitle}
                label="Title"
                required
                actionCallBack={checkChanges}
                isEmpty={moduleTitleIsEmpty}
                placeholder="Placeholder input"
                id={`taskTitleValue${index}`}
              />
            </div>

            <div className="w-full flex mt-4 phone:flex-col ">
              <div className="w-full ">
                <div className="text-[#979797] text-[16px] font-medium">
                  Position
                </div>
                <div className="w-full relative h-[45px] flex items-center px-2 text-[#979797] border-[1px] border-[#DEDEDE] rounded-[4px]">
                  {contentPosition4Module}

                  <div className="absolute right-3 top-[55%] -translate-y-1/2">
                    <ToolTip
                      content={
                        <div className="w-full flex flex-col justify-center">
                          <p className="font-medium">Task Position</p>
                          <p className="mt-1 text-gray-600 ">
                            This defines the sequence of tasks, that follows
                            numerical identifiers such as 1001, 1002, 1003, to
                            indicate their order.
                          </p>
                        </div>
                      }
                    />
                  </div>
                </div>
              </div>
              {/* <div className="w-1/2 pl-4 phone:w-full phone:pl-0 phone:mt-2">
                <DurationPicker
                  setDuration={setContentDuration4Module}
                  duration={contentDuration4Module}
                  name={`contentDurationModule1${index}`}
                  addToolTip
                  toolTipTitle="Task Duration"
                  toolTipContent="This indicates the time estimated (Content +Quiz) to complete the task by the participants"
                />
              </div> */}
            </div>
          </div>
        )}

        {
          // ${rotate ?"h-auto mt-12 visible":"h-0 mt-0 invisible"}
        }
        <div
          className={`w-full  h-auto ${
            taskIsWithModule ? "mt-12" : "mt-0"
          }   py-2.5  rounded-lg  `}
        >
          <div className="w-[80%] phone:w-full text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
            Task Content<span className="text-red-500 ml-2 ">*{}</span>
          </div>

          {
            <div
              className={`w-[90%] phone:w-[100%] ${
                rotate ? "visible" : "hidden"
              }`}
            >
              {/* <CourseManagementFileUploader
                type={"videoAndPdf"}
                mkv
                mp4
                webp
                maximumFileSize="2GB"
                uploadFile={setUploadedFile}
                uploadedFileName={
                  mode === "New" ? moduleFiles[index] : fileObject
                }
                fileUploadSuccess={false}
                deleteUploadFile={() => {}}
                taskIdReplace={`task-file-upload${index}`}
                mode={mode === "New" ? "New" : "Edit"}
                uploading={false}
                progress={0}
                timeLeft={0}
                videoAlreadyUploaded={0}
                updateDiscardChanges={checkChanges}
              /> */}

              <FileUploadCourseLibrary
                type="videoAndPdf"
                mkv
                mp4
                webp
                pdf
                maximumFileSize="2GB"
                fileSize={fileObject.size}
                uploadedFileSize={setVideoFileSize}
                fileUploaded={
                  mode === "New"
                    ? moduleFiles[index]
                    : {
                        name: fileObject.name,
                        type: fileObject.type.includes("video")
                          ? "video/mp4"
                          : "application/pdf",
                        size: fileObject.size,
                      }
                }
                uploadFile={setVideoUpload}
                uploadedFileName={
                  mode === "New" ? moduleFiles[index] : fileObject.name
                }
                fileUploadSuccess={false}
                deleteUploadFile={() => {}}
                progress={videoProgress}
                totalToUpload={""}
                alreadyUploaded={videoAlreadyUploaded}
                timeLeft={videoUploadTimeLeft}
                uploading={uploading}
                updateDiscardChanges={checkChanges}
                mode="Edit"
                setContentDuration={setContentDuration4Module}
              />
            </div>
          }
        </div>

        <div className="w-full h-auto mx-auto  mt-8 ">
          <input
            type="hidden"
            value={toggleState}
            id={`toggleStateValue${index}`}
          />
          <ToggleSwitch
            value={toggleState}
            onChange={() => {
              setToggleState(!toggleState);
              setQuizAdded(!toggleState);
              checkChanges();
            }}
            idTrack={`toggleSwitchForQuiz${index}`}
          />
          <div className="w-[706px]">
            <span className="text-[#555555] text-sm font-normal">Toggle</span>
            <span className="text-[#05aa4b] text-sm font-normal "> ON</span>
            <span className="text-[#555555] text-sm font-normal ">/</span>
            <span className="text-[#ff2728] text-sm font-normal">OFF </span>
            <span className="text-[#555555] text-sm font-normal">
              to include a quiz for this task
            </span>
          </div>
        </div>

        {toggleState && (
          <div className={styles.quizFrame}>
            <div className={styles.quizInnerFrame}>
              <div className="w-full h-11 px-4 py-2.5 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
                <div className="text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                  {`Task ${index + 1} Quiz details`}
                </div>
              </div>

              <div className="w-[80%] flex justify-between items-center phone:w-full mt-6 phone:flex-col">
                <div className="w-[47%] phone:w-full">
                  <DurationPicker
                    setDuration={setQuizDuration}
                    duration={quizDuration}
                    name={`quizDurationModule1${index}`}
                    addToolTip
                    toolTipTitle="Quiz Duration"
                    toolTipContent="This indicates the time allocated to complete the quiz by the participants "
                  />
                </div>

                <div className="w-[47%] phone:w-full">
                  <CrestAgileInput
                    variant="text"
                    height="medium"
                    width="full"
                    getInputedValue={setQuizPassMark}
                    value={quizPassMark}
                    label="Pass Mark"
                    actionCallBack={checkChanges}
                    required
                    isEmpty={quizPassMarkIsEmpty}
                    placeholder="Placeholder Text"
                    id={`quiz-passmark4test${index}`}
                    addToolTip
                    toolTipTitle="Pass Mark"
                    toolTipContent="This defines the minimum score required to pass the quiz."
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {toggleState && (
          <div className={styles.questionFrame}>
            <div className="w-full h-11 px-4 py-2.5 mt-8 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
              <div className="text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                {"Quiz Questions"}
              </div>
            </div>

            {
              // taskIsWithModule
              //   ? currentModuleQuestions.length < 1
              //   : quizQuestions.length < 1
              (
                taskIsWithModule
                  ? mode === "New"
                    ? moduleInstance.quizQuestion.length < 1
                    : currentModuleQuestionsMain.length < 1
                  : quizQuestions.length < 1
              ) ? (
                <div className={styles.noQuestionAdded}>
                  <div className="grow shrink basis-0 flex-col justify-start items-end gap-4 inline-flex">
                    <div className="self-stretch h-[179px] flex-col justify-start items-center gap-16 flex">
                      <div className="self-stretch h-[179px] flex-col justify-center items-center gap-6 flex">
                        <div className="self-stretch h-[118px] flex-col justify-start items-center gap-6 flex">
                          <div className="w-12 h-12 justify-center items-center inline-flex">
                            <img
                              src="/icons/message-question.svg"
                              alt="message question"
                              className="w-12 h-12"
                            />
                          </div>
                          <div className="flex-col justify-start items-center gap-1 flex">
                            <div className="text-[#3c3c3c] text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                              No Question Added Yet
                            </div>
                            <div className="w-[428px] text-center text-[#818181] text-xs font-medium font-['GT Walsheim Pro'] leading-[18px]">
                              Click on the button below to add question
                            </div>
                          </div>
                        </div>

                        <div className="w-full flex justify-center">
                          <Button
                            variant="secondaryPrimaryTwo500"
                            width={"normal"}
                            onClick={() => {
                              setDisplayQuestionModal(true);
                            }}
                            id="addModuleQuestionButton"
                          >
                            <span className="flex items-center">
                              <img
                                src="/icons/purplePlus.svg"
                                alt="purple plus"
                                className="w-4 h-4 mr-2"
                              />

                              <p className="py-1">Add Question</p>
                            </span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={styles.questionAddedFrame}>
                  <div className="w-full  mt-4" />

                  {mode === "New"
                    ? moduleInstance.quizQuestion.length > 0
                      ? moduleInstance.quizQuestion.map(
                          (questionInstance: any, questionIndex: number) => (
                            <ModuleQuizEditAndDeleteFrame
                              index={questionIndex}
                              viewModuleQuestion={viewModuleQuestion}
                              deleteModuleQuiz={deleteModuleQuiz}
                              question={questionInstance}
                            />
                          )
                        )
                      : null
                    : currentModuleQuestionsMain.length > 0 &&
                      quiz !== undefined
                    ? currentModuleQuestionsMain.map(
                        (question: any, questionIndex: number) => (
                          <ModuleQuizEditAndDeleteFrame
                            index={questionIndex}
                            viewModuleQuestion={viewModuleQuestion}
                            deleteModuleQuiz={deleteModuleQuiz}
                            question={question}
                          />
                        )
                      )
                    : null}
                </div>
              )
            }
          </div>
        )}

        <div className="w-full flex justify-between phone:justify-start phone:flex-col phone:px-2 items-center phone:w-full phone:mt-4 mt-8">
          <div className="h-12 phone:w-full phone:mt-4 mr-4 phone:mr-0">
            {/* <Button
              variant="secondaryRed500"
              onClick={() => {
                setDisplayModuleModal(true);
              }}
            >
              <p className="py-1">Delete Task</p>
            </Button> */}

            {mode === "Edit" &&
              toggleState &&
              currentModuleQuestions.length > 0 && (
                <Button
                  variant="secondaryPrimaryTwo500"
                  width={isMobile ? "full" : "normal"}
                  onClick={() => {
                    setEditMode(false);
                    setDisplayQuestionModal(true);
                  }}
                  id="add-question4quiz"
                >
                  <span className="flex items-center w-full justify-center">
                    <img
                      src="/icons/purplePlus.svg"
                      alt="purple plus"
                      className="w-4 h-4 mr-2"
                    />

                    <p className="py-1">
                      {currentModuleQuestions.length > 0
                        ? "Add Another Question"
                        : "Add Question"}
                    </p>
                  </span>
                </Button>
              )}
          </div>

          {mode !== "New" && (
            <div className=" h-12 phone:w-full phone:mt-2 ">
              <Button
                variant="primaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                disabled={disabelSubmit}
                onClick={() => {
                  updateModuleInstance();
                }}
                id={`save-changes-task${index}`}
              >
                <p className="w-full">Save Changes</p>
              </Button>
            </div>
          )}
        </div>

        <div className="w-full  border mt-4" />
      </div>
    </div>
  );
}

export default ViewModuleFrame;
