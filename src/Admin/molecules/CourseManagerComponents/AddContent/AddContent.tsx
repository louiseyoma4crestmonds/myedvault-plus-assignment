import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Button from "@/admin/atoms/Button";
import ToggleSwitch from "@/admin/atoms/ToggleSwitch";
import { useUserDetailContext } from "@/admin/Contexts/context";
import ModuleQuizEditAndDeleteFrame from "@/admin/atoms/ModuleQuizEditAndDeleteFrame";
// import CourseManagementFileUploader from "@/admin/organisms/CourseManagementFileUploader";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import DurationPicker from "@/admin/atoms/DurationPicker";
import FileUploadCourseLibrary from "@/admin/organisms/FileUploadCourseLibrary";
import ToolTip from "@/admin/atoms/ToolTip";
// import CourseManagementFileUploader from "@/admin/organisms/CourseManagementFileUploader";
// import FileUpload from "src/Admin/organisms/FileUpload";
import QuestionSavedSuccessfully from "../../QuestionSavedSuccessfully";
import ViewModuleFrameAddNewTask from "../ViewModuleFrameAddNewTask";
import ViewModuleFrame from "../ViewModuleFrame";
import AddQuestionModal from "../../AddQuestionModal";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";
import { AddContentProps } from "./AddContent.type";
import styles from "./AddContent.module.css";

function AddContent(props: AddContentProps): JSX.Element {
  const { data: session } = useSession();

  const {
    mode,
    contentTitle,
    setContentTitle,
    setContentType,
    updateDiscardChanges,
    contentPosition4Module,
    setContentPosition4Module,
    // contentDuration4Module,
    setContentDuration4Module,
    // contentTitleIsEmpty,
    contentPositionIsEmpty,
    // contentDurationIsEmpty,
    taskIsWithModule,

    quizDuration,
    quizPassMark,
    setQuizDuration,
    setQuizPassMark,
    setQuizAdded,
    quizDurationIsEmpty,
    quizPassMarkIsEmpty,

    questionNumber,
    setQuestionNumber,
    allQuestions,
    setAllQuestions,
    addAnotherModuleAction,
    moduleObject,
    setModuleObject,
    currentModuleQuestions,
    setCurrentModuleQuestions,
    taskDetail,
    quizQuestions,
    setQuizQuestions,
    userDetails,
    // setUploadedFile,
    // uploadedFile,
    refreshContent,
    isMobile,
    setShowDiscardChanges,
    moduleFiles,
    showExtraAddTask,
    setShowExtraAddTask,
    updateEnableSave,

    uploading,
    videoUploadTimeLeft,
    videoAlreadyUploaded,
    videoProgress,
    setVideoFileSize,
    videoUpload,
    setVideoUpload,
    uploadedFileName,
    setUploadedFileName,
  } = props;

  console.log(
    contentPosition4Module,
    contentPositionIsEmpty,
    quizDurationIsEmpty
    // contentDurationIsEmpty
  );
  console.log("////////////", currentModuleQuestions);

  const [displayUpgradeModal, setDisplayUpgradeModal] = useState(false);
  const [rotate, setRotate] = useState(
    taskIsWithModule ? mode === "New" : true
  );
  const [toggleState, setToggleState] = useState(
    mode === "New"
      ? false
      : taskIsWithModule
      ? false
      : taskDetail.task_details[0].has_quiz
  );

  const toggleInitialState =
    mode === "New"
      ? false
      : taskIsWithModule
      ? false
      : taskDetail.task_details[0].has_quiz;
  const [displayQuestionModal, setDisplayQuestionModal] = useState(false);
  const [addMoreModule, setAddMoreModule] = useState(false);

  const [
    displayQuestionSavedSuccessfully,
    setDisplayQuestionSavedSuccessfully,
  ] = useState(false);
  const [questionId, setQuestionId] = useState(0);

  const [displayDeleteQuestionModal, setDisplayDeleteQuestionModal] =
    useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editIndex, setEditIndex] = useState(0);

  const [monduleNumber, setModuleNumber] = useState(
    mode === "New"
      ? 1
      : taskDetail?.task_details[0].taskWithModule === true
      ? taskDetail?.task_details[0].module_detail.length
      : taskDetail?.task_details[0].length
  );

  const saveQuestionAndAddAnotherCall = (state: boolean) => {
    if (state) {
      setDisplayQuestionModal(true);
    } else {
      setDisplayQuestionModal(false);
    }
  };

  const UserDetails = useUserDetailContext();

  const setCrums = () => {
    if (mode === "New") {
      UserDetails.setBreadCrumb([
        "Home",
        "Course Manager",
        "Create Course",
        "Add Module",
        "Content",
      ]);
    } else {
      UserDetails.setBreadCrumb([
        "Home",
        "Course Manager",
        "All Courses",
        localStorage.getItem("courseTitle") || "",
        taskIsWithModule ? "Task & Content" : "Content",
      ]);
    }
  };

  useEffect(() => {
    setCrums();
    setContentPosition4Module("1");
    localStorage.removeItem("fileSelected");
  }, []);

  const deleteQuestionMain = () => {
    if (taskIsWithModule) {
      setCurrentModuleQuestions(
        currentModuleQuestions.filter(
          (questions) => questions.id !== currentModuleQuestions[editIndex].id
        )
      );
    } else {
      setQuizQuestions(
        quizQuestions.filter(
          (questions: { id: number }) => questions.id !== questionId
        )
      );
    }

    setDisplayQuestionModal(false);
    setDisplayDeleteQuestionModal(false);
    setEditMode(false);
  };
  const deleteModuleQuiz = (index: number, questionId2: number) => {
    setQuestionId(questionId2);
    setEditIndex(index);
    setDisplayDeleteQuestionModal(true);
  };

  const viewModuleQuestion = (index: number, questionId2: number) => {
    console.log("", index);
    setCurrentModuleQuestions(
      quizQuestions.filter((questions: any) => questions.id === questionId2)
    );
    setEditIndex(0);
    setEditMode(true);
    setDisplayQuestionModal(true);
  };

  const removeSelectedModule = (moduleIndex: number) => {
    setModuleObject(moduleObject.slice(moduleIndex, 1));
  };

  const resetModule = () => {
    setContentTitle("");
    setContentType("");
    // setContentDuration4Module("");
    setContentPosition4Module("");
    setQuizAdded(false);
    setQuizDuration("");
    setQuizPassMark("");
    setToggleState(false);
    setAllQuestions([]);
    setCurrentModuleQuestions([]);
    //  const element = document.getElementById(`contentDurationMain${monduleNumber}`);
    // if(element){
    //   element.textContent = element.textContent.replace(contentDuration4Module, "00:00:00");

    // }
  };

  const expandUpper = () => {
    const lastTask = document.getElementById(
      `arrow-button${moduleObject.length - 1}`
    );
    lastTask?.click();
  };

  return (
    <div className={styles.frame}>
      {displayUpgradeModal && (
        <TrialAccountUpgradeModal
          closeButton={setDisplayUpgradeModal}
          isMobile={isMobile}
        />
      )}
      {displayDeleteQuestionModal && (
        <DeleteModal4LearningJourney
          setShowDeleteModal={setDisplayDeleteQuestionModal}
          deleteCallBack={deleteQuestionMain}
          action={"DeleteQuizQuestion"}
        />
      )}
      {displayQuestionSavedSuccessfully && (
        <QuestionSavedSuccessfully
          setDisplayQuestionSavedSuccessfully={
            setDisplayQuestionSavedSuccessfully
          }
          saveQuestionAndAddAnotherCall={saveQuestionAndAddAnotherCall}
        />
      )}
      {displayQuestionModal && (
        <AddQuestionModal
          questionNumber={questionNumber}
          setQuestionNumber={setQuestionNumber}
          allQuestions={allQuestions}
          setAllQuestions={setAllQuestions}
          setDisplayQuestionModal={setDisplayQuestionModal}
          currentModuleQuestions={currentModuleQuestions}
          setCurrentModuleQuestions={setCurrentModuleQuestions}
          editMode={editMode}
          editIndex={editIndex}
          taskIsWithModule={taskIsWithModule}
          quizQuestions={quizQuestions}
          setQuizQuestions={setQuizQuestions}
          userDetails={userDetails}
          updateEnableSave={updateEnableSave}
        />
      )}

      {taskIsWithModule && moduleObject.length > 0
        ? moduleObject.map((moduleInsance, index) => (
            <ViewModuleFrame
              index={index}
              moduleInstance={moduleInsance}
              removeSelectedModule={removeSelectedModule}
              mode="New"
              currentModuleQuestions={currentModuleQuestions}
              setCurrentModuleQuestions={setCurrentModuleQuestions}
              setQuizQuestions={setQuizQuestions}
              userDetails={userDetails}
              moduleFiles={moduleFiles}
            />
          ))
        : null}

      {taskIsWithModule &&
      mode === "New" &&
      moduleObject.length > 0 &&
      showExtraAddTask === true ? (
        <div className=" phone:w-full phone:mr-0 phone:px-2 h-12 mr-8">
          <Button
            variant="secondaryPrimaryTwo500"
            width="normal"
            onClick={() => {
              if (addAnotherModuleAction) {
                expandUpper();
                if (setShowExtraAddTask) {
                  setShowExtraAddTask(false);
                }
              }
              setModuleNumber(moduleObject.length + 1);
              setContentPosition4Module(`${monduleNumber + 1}`);
              setTimeout(() => {
                document.getElementById(`mainTaskFrameDropdown`)?.click();
              }, 300);
            }}
            id="AddAnotherTask4Module"
          >
            <p className="flex items-center py-1.5">
              <img
                src="/icons/purplePlus.svg"
                className="w-4 h-4 mr-2"
                alt="purple plus"
              />
              Add Another Task
            </p>
          </Button>
        </div>
      ) : null}

      <div
        className={`w-full bg-white ${
          mode === "Edit" && taskIsWithModule && "p-4"
        }`}
      >
        {taskIsWithModule &&
        mode === "Edit" &&
        taskDetail?.task_details[0].module_detail.length > 0
          ? taskDetail?.task_details[0].module_detail.map(
              (moduleInsance: any, index: number) => (
                <ViewModuleFrame
                  index={index}
                  moduleInstance={moduleInsance}
                  mode="Edit"
                  quiz={moduleInsance.has_quiz ? moduleInsance.module_quiz : ""}
                  // quiz={taskDetail?.task_details[0].module_quiz[index]}
                  content={taskDetail?.task_details[0].module_content[index]}
                  quizQuestions={quizQuestions}
                  currentModuleQuestions={
                    moduleInsance.has_quiz
                      ? taskDetail?.task_details[0].module_content[index]
                          ?.quiz_question
                      : []
                  }
                  // currentModuleQuestions={quizQuestions?.filter(
                  //   (quizQ: any) =>
                  //     quizQ.quiz?.id ===
                  //     taskDetail?.task_details[0].module_quiz[index]?.module_id
                  // )}
                  // taskDetail?.task_details[0].module_quiz[index]?.id
                  setCurrentModuleQuestions={setCurrentModuleQuestions}
                  userDetails={userDetails}
                  setQuizQuestions={setQuizQuestions}
                  refreshContent={refreshContent}
                  taskDetail={taskDetail?.task_details[0].task}
                  isMobile={isMobile}
                  setShowDiscardChanges={setShowDiscardChanges}
                />
              )
            )
          : null}

        {addMoreModule && (
          <ViewModuleFrameAddNewTask
            index={taskDetail?.task_details[0].module_detail.length}
            moduleInstance={taskDetail?.task_details[0].task}
            userDetails={userDetails}
            setAddMoreModule={setAddMoreModule}
            refreshContent={refreshContent}
            isMobile={isMobile}
            moduleNumber={monduleNumber}
          />
        )}

        {taskIsWithModule && mode === "Edit" ? (
          <div className="phone:w-full">
            <Button
              variant="secondaryPrimaryTwo500"
              width={isMobile ? "full" : "normal"}
              onClick={() => {
                if (
                  taskDetail?.task_details[0].module_detail.length >= 2 &&
                  session?.user.user.token.token.userData.data[0].user
                    .is_trial_account === true
                ) {
                  setDisplayUpgradeModal(true);
                } else {
                  setAddMoreModule(true);
                  setModuleNumber(
                    mode === "Edit"
                      ? Number(
                          taskDetail?.task_details[0].module_detail.length
                        ) + 1
                      : monduleNumber + 1
                  );
                  setContentPosition4Module(
                    `${
                      mode === "Edit"
                        ? Number(
                            taskDetail?.task_details[0].module_detail.length
                          ) + 1
                        : monduleNumber + 1
                    }`
                  );
                }
              }}
            >
              <p className="flex items-center justify-center py-1.5 w-full">
                <img
                  src="/icons/purplePlus.svg"
                  className="w-4 h-4 mr-2"
                  alt="purple plus"
                />
                Add Another Task
              </p>
            </Button>
          </div>
        ) : null}
      </div>

      {(mode === "New" || !taskIsWithModule) && showExtraAddTask === false && (
        <div className={styles.moduleFrame} id="moduleFrame">
          <div id="moduleTitleErrorValue" className="w-0 h-0" />
          <div id="modulePositionErrorValue" className="w-0 h-0" />
          {taskIsWithModule && (
            <div className={styles.dropDownBar}>
              <div className={styles.dropDownBarTitle}>
                Task {1 + moduleObject.length}
              </div>
              <span
                onClick={() => {
                  setRotate(!rotate);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                id="mainTaskFrameDropdown"
              >
                <img
                  src="/icons/blackArrowdown.svg"
                  alt="black arrow"
                  className={`w-5 h-5 cursor-pointer transition-transform transform  ease-out duration-300  ${
                    rotate ? "-rotate-180" : "rotate-0"
                  }`}
                />
              </span>
            </div>
          )}

          <div
            className={`${styles.innerFrame} ${
              rotate ? "h-auto visible" : "h-0 invisible"
            } transition-transform transform  ease-out duration-500`}
          >
            {taskIsWithModule && (
              <div className={styles.innerFrameTitleBar}>
                <div className={styles.innerFrameTitle}>
                  {"Add Task Details"}
                </div>
                <div
                  className="w-8 h-8 ml-4 cursor-pointer"
                  tabIndex={0}
                  role="button"
                  onKeyDown={() => {}}
                  onClick={() => {
                    setRotate(!rotate);
                    setModuleNumber(monduleNumber - 1);
                    resetModule();
                    if (setShowExtraAddTask) {
                      setShowExtraAddTask(true);
                    }
                    expandUpper();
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
                    getInputedValue={setContentTitle}
                    value={contentTitle}
                    label="Title"
                    required
                    // isEmpty={contentTitleIsEmpty}
                    actionCallBack={updateDiscardChanges}
                    placeholder="Placeholder input"
                    id="taskTitleValue"
                  />
                </div>

                <div className="w-full flex mt-4 phone:flex-col">
                  <div className="w-full phone:w-full phone:pr-0">
                    <div className="text-[#979797] text-[16px] font-medium">
                      Position
                    </div>
                    <div className="w-full relative h-[45px] flex items-center px-2 text-[#979797] border-[1px] border-[#DEDEDE] rounded-[4px]">
                      {monduleNumber}

                      <div className="absolute right-3 top-[55%] -translate-y-1/2">
                        <ToolTip
                          content={
                            <div className="w-full flex flex-col justify-center">
                              <p className="font-medium">Task Position</p>
                              <p className="mt-1 text-gray-600 ">
                                This defines the sequence of tasks, that follows
                                numerical identifiers such as 1001, 1002, 1003,
                                to indicate their order.
                              </p>
                            </div>
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div
              className={`w-full  h-auto ${
                taskIsWithModule ? "mt-12" : "mt-0"
              }   py-2.5 phone:py-0  rounded-lg  `}
            >
              {taskIsWithModule ? (
                <div className="w-[80%] text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                  Task Content<span className="text-red-500 ml-2 ">*</span>
                </div>
              ) : (
                <div className="w-full h-11 mb-4 px-4 py-2.5 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
                  <div className="text-[#3c3c3c] text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                    Upload Content
                  </div>
                </div>
              )}
              {
                <div className="w-full phone:w-full">
                  {
                    <FileUploadCourseLibrary
                      id={`task-file-upload${1 + moduleObject.length}`}
                      type="videoAndPdf"
                      mkv
                      mp4
                      webp
                      pdf
                      maximumFileSize="2GB"
                      fileSize={videoUpload?.size || ""}
                      uploadedFileSize={setVideoFileSize}
                      fileUploaded={videoUpload}
                      uploadFile={setVideoUpload}
                      uploadedFileName={uploadedFileName}
                      fileUploadSuccess={false}
                      deleteUploadFile={() => {}}
                      progress={videoProgress}
                      totalToUpload={""}
                      alreadyUploaded={videoAlreadyUploaded}
                      timeLeft={videoUploadTimeLeft}
                      uploading={uploading}
                      setUploadedFileName={setUploadedFileName}
                      setContentDuration={setContentDuration4Module}
                    />
                  }
                </div>
              }
            </div>

            <div className="w-full phone:w-full phone:px-4 mx-auto  mt-8">
              <ToggleSwitch
                value={toggleState}
                idTrack="toggleSwitchForQuiz"
                onChange={() => {
                  //  console.log("testing toggle ....",toggleInitialState,toggleState)
                  if (mode === "Edit" && toggleInitialState !== !toggleState) {
                    if (setShowDiscardChanges) {
                      setShowDiscardChanges(true);
                    }
                  }
                  setToggleState(!toggleState);
                  setQuizAdded(!toggleState);
                }}
              />
              <div className="w-[706px] phone:w-full mt-2">
                <span className="text-[#555555] text-sm font-normal">
                  Toggle
                </span>
                <span className="text-[#05aa4b] text-sm font-normal "> ON</span>
                <span className="text-[#555555] text-sm font-normal ">/</span>
                <span className="text-[#ff2728] text-sm font-normal">OFF </span>
                <span className="text-[#555555] text-sm font-normal">
                  to include a quiz for this{" "}
                  {taskIsWithModule ? "task" : "module"}
                </span>
              </div>
            </div>

            {toggleState && (
              <div className={styles.quizFrame}>
                <div className={styles.quizInnerFrame}>
                  <div className="w-full h-11 px-4 py-2.5 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
                    <div className="text-neutral-700 text-base font-bold ">
                      {`${taskIsWithModule ? "Task" : "Module"} ${
                        1 + moduleObject.length
                      } Quiz details`}
                    </div>
                  </div>

                  <div className="w-[80%] flex justify-between phone:justify-start phone:flex-col phone:gap-4 items-center phone:w-full mt-6">
                    <div className="w-[47%] phone:w-full">
                      <DurationPicker
                        setDuration={setQuizDuration}
                        duration={quizDuration}
                        name="quizDuration1"
                        addToolTip
                        toolTipTitle="Quiz Duration"
                        toolTipContent="This indicates the time allocated to complete the quiz by the participants "
                      />
                    </div>

                    <div className="w-[47%] phone:w-full">
                      <CrestAgileInput
                        variant="number"
                        height="medium"
                        width="full"
                        getInputedValue={setQuizPassMark}
                        value={quizPassMark}
                        label="Pass Mark (%)"
                        required
                        isEmpty={quizPassMarkIsEmpty}
                        placeholder="e.g 90"
                        actionCallBack={updateDiscardChanges}
                        id="quiz-passmark4test"
                        addToolTip
                        toolTipTitle="Pass Mark"
                        toolTipContent="This defines the minimum score required to pass the quiz."
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {toggleState ? (
              <div className={styles.questionFrame}>
                <div className="w-full h-11 px-4 py-2.5 mt-8 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
                  <div className="text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                    {"Quiz Questions"}
                  </div>
                </div>

                {(
                  taskIsWithModule
                    ? currentModuleQuestions === undefined ||
                      currentModuleQuestions.length < 1
                    : quizQuestions === undefined || quizQuestions.length < 1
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
                              id="add-question4quiz"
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
                    {taskIsWithModule
                      ? currentModuleQuestions.length > 0
                        ? currentModuleQuestions.map((question, index) => (
                            <ModuleQuizEditAndDeleteFrame
                              index={index}
                              question={question}
                              viewModuleQuestion={viewModuleQuestion}
                              deleteModuleQuiz={deleteModuleQuiz}
                            />
                          ))
                        : null
                      : quizQuestions.length > 0
                      ? quizQuestions.map((question: any, index: number) => (
                          <ModuleQuizEditAndDeleteFrame
                            index={index}
                            question={question}
                            viewModuleQuestion={viewModuleQuestion}
                            deleteModuleQuiz={deleteModuleQuiz}
                          />
                        ))
                      : null}

                    {!taskIsWithModule && (
                      <div className="w-full phone:w-full phone:mt-4 mt-8 phone:px-2">
                        <span>
                          <Button
                            variant="secondaryPrimaryTwo500"
                            width={isMobile ? "full" : "normal"}
                            onClick={() => {
                              setEditMode(false);
                              setDisplayQuestionModal(true);
                            }}
                          >
                            <p className="flex items-center justify-center py-1.5 phone:w-full ">
                              <img
                                src="/icons/purplePlus.svg"
                                className="w-4 h-4 mr-2"
                                alt="purple plus"
                              />
                              Add Another Question
                            </p>
                          </Button>
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : null}

            {taskIsWithModule && (
              <div className="w-full flex phone:flex-col phone:gap-2 items-center phone:w-full phone:mt-4 mt-8">
                {toggleState &&
                  (taskIsWithModule
                    ? currentModuleQuestions.length > 0
                    : quizQuestions.length > 1) && (
                    <div className="h-12 phone:w-full  phone:mt-4 mr-2 phone:mr-0 phone:px-2">
                      <Button
                        variant="secondaryPrimaryTwo500"
                        width={isMobile ? "full" : "normal"}
                        onClick={() => {
                          setEditMode(false);
                          setDisplayQuestionModal(true);
                        }}
                      >
                        <p className="flex items-center justify-center py-1.5 phone:w-full">
                          <img
                            src="/icons/purplePlus.svg"
                            className="w-4 h-4 mr-2"
                            alt="purple plus"
                          />
                          Add Another Question
                        </p>
                      </Button>
                    </div>
                  )}

                <div className=" phone:w-full phone:mr-0 phone:px-2 h-12 mr-8">
                  <Button
                    variant="secondaryPrimaryTwo500"
                    width="normal"
                    onClick={() => {
                      if (
                        monduleNumber >= 2 &&
                        session?.user.user.token.token.userData.data[0].user
                          .is_trial_account === true
                      ) {
                        setDisplayUpgradeModal(true);
                      } else if (addAnotherModuleAction) {
                        addAnotherModuleAction();
                        setModuleNumber(monduleNumber + 1);
                        setContentPosition4Module(`${monduleNumber + 1}`);
                        //    setContentDuration4Module("00:00:00");
                        resetModule();
                        setVideoUpload(undefined);
                        if (setUploadedFileName) {
                          setUploadedFileName("undefined");
                        }
                      }

                      // if (addAnotherModuleAction) {
                      //   addAnotherModuleAction();
                      // }
                      // setModuleNumber(monduleNumber + 1);
                      // resetModule();
                    }}
                    id="AddAnotherTask4Module"
                  >
                    <p className="flex items-center py-1.5">
                      <img
                        src="/icons/purplePlus.svg"
                        className="w-4 h-4 mr-2"
                        alt="purple plus"
                      />
                      Add Another Task
                    </p>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {!taskIsWithModule && mode === "Edit" && (
        <div className={styles.moduleFrame} id="moduleFrame">
          <div id="moduleTitleErrorValue" className="w-0 h-0" />
          <div id="modulePositionErrorValue" className="w-0 h-0" />
          <div
            className={`${styles.innerFrame} ${
              rotate ? "h-auto visible" : "h-0 invisible"
            } transition-transform transform  ease-out duration-500`}
          >
            <div
              className={`w-full  h-auto ${
                taskIsWithModule ? "mt-12" : "mt-0"
              }   py-2.5 phone:py-0  rounded-lg  `}
            >
              <div className="w-full h-11 mb-4 px-4 py-2.5 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
                <div className="text-[#3c3c3c] text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                  Upload Content
                </div>
              </div>

              {
                <div className="w-full phone:w-full">
                  {mode === "Edit" && (
                    <FileUploadCourseLibrary
                      id={`task-file-upload${1 + moduleObject.length}`}
                      type="videoAndPdf"
                      mkv
                      mp4
                      webp
                      pdf
                      maximumFileSize="2GB"
                      fileSize={
                        taskIsWithModule
                          ? ""
                          : taskDetail.task_details[0].content[0].content_size
                      }
                      uploadedFileSize={setVideoFileSize}
                      fileUploaded={
                        taskIsWithModule
                          ? ""
                          : {
                              name: taskDetail.task_details[0].content[0].title,
                              type: taskDetail.task_details[0].content[0].content_type.includes(
                                "video"
                              )
                                ? "video/mp4"
                                : "application/pdf",
                              size: taskIsWithModule
                                ? ""
                                : taskDetail.task_details[0].content[0]
                                    .content_size,
                            }
                      }
                      uploadFile={setVideoUpload}
                      uploadedFileName={
                        taskDetail.task_details[0].content[0].title
                      }
                      fileUploadSuccess={false}
                      deleteUploadFile={() => {}}
                      progress={videoProgress}
                      totalToUpload={""}
                      alreadyUploaded={videoAlreadyUploaded}
                      timeLeft={videoUploadTimeLeft}
                      uploading={uploading}
                      updateDiscardChanges={updateDiscardChanges}
                      mode="Edit"
                      setContentDuration={setContentDuration4Module}
                    />
                  )}
                </div>
              }
            </div>
            <div className="w-full phone:w-full phone:px-4 mx-auto  mt-8">
              <ToggleSwitch
                value={toggleState}
                idTrack="toggleSwitchForQuiz"
                onChange={() => {
                  //  console.log("testing toggle ....",toggleInitialState,toggleState)
                  if (mode === "Edit" && toggleInitialState !== !toggleState) {
                    if (setShowDiscardChanges) {
                      setShowDiscardChanges(false);
                    }
                  }
                  setToggleState(!toggleState);
                  setQuizAdded(!toggleState);
                }}
              />
              <div className="w-[706px] phone:w-full mt-2">
                <span className="text-[#555555] text-sm font-normal">
                  Toggle
                </span>
                <span className="text-[#05aa4b] text-sm font-normal "> ON</span>
                <span className="text-[#555555] text-sm font-normal ">/</span>
                <span className="text-[#ff2728] text-sm font-normal">OFF </span>
                <span className="text-[#555555] text-sm font-normal">
                  to include a quiz for this{" "}
                  {taskIsWithModule ? "task" : "module"}
                </span>
              </div>
            </div>

            {toggleState ? (
              <div className={styles.questionFrame}>
                <div className={styles.quizInnerFrame}>
                  <div className="w-full h-11 px-4 py-2.5 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
                    <div className="text-neutral-700 text-base font-bold ">
                      {`${taskIsWithModule ? "Task" : "Module"} ${
                        1 + moduleObject.length
                      } Quiz details`}
                    </div>
                  </div>

                  <div className="w-[80%] flex justify-between phone:justify-start phone:flex-col phone:gap-4 items-center phone:w-full mt-6">
                    <div className="w-[47%] phone:w-full">
                      <DurationPicker
                        setDuration={setQuizDuration}
                        duration={quizDuration}
                        name="quizDuration2"
                        addToolTip
                        toolTipTitle="Module Duration"
                        toolTipContent="This indicates the time estimated (Content +Quiz) to complete the module by the participants "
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
                        required
                        isEmpty={quizPassMarkIsEmpty}
                        placeholder="Placeholder Text"
                        actionCallBack={updateDiscardChanges}
                        id="quiz-passmark4test"
                        addToolTip
                        toolTipTitle="Pass Mark"
                        toolTipContent="This defines the minimum score required to pass the quiz."
                      />
                    </div>
                  </div>
                </div>

                <div className="w-full h-11 px-4 py-2.5 mt-8 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
                  <div className="text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                    {"Quiz Questions"}
                  </div>
                </div>

                {quizQuestions === undefined || quizQuestions.length < 1 ? (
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
                              id="add-question4quiz"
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
                    {taskIsWithModule
                      ? currentModuleQuestions.length > 0
                        ? currentModuleQuestions.map((question, index) => (
                            <ModuleQuizEditAndDeleteFrame
                              index={index}
                              question={question}
                              viewModuleQuestion={viewModuleQuestion}
                              deleteModuleQuiz={deleteModuleQuiz}
                            />
                          ))
                        : null
                      : quizQuestions.length > 0
                      ? quizQuestions.map((question: any, index: number) => (
                          <ModuleQuizEditAndDeleteFrame
                            index={index}
                            question={question}
                            viewModuleQuestion={viewModuleQuestion}
                            deleteModuleQuiz={deleteModuleQuiz}
                          />
                        ))
                      : null}

                    {!taskIsWithModule && (
                      <div className="w-full phone:w-full phone:mt-4 mt-8 phone:px-2">
                        <span>
                          <Button
                            variant="secondaryPrimaryTwo500"
                            width={isMobile ? "full" : "normal"}
                            onClick={() => {
                              setEditMode(false);
                              setDisplayQuestionModal(true);
                            }}
                            id="Add-new-QuestionButton"
                          >
                            <p className="flex items-center justify-center py-1.5 phone:w-full ">
                              <img
                                src="/icons/purplePlus.svg"
                                className="w-4 h-4 mr-2"
                                alt="purple plus"
                              />
                              Add Another Question
                            </p>
                          </Button>
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

export default AddContent;
