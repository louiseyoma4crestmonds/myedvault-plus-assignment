import { useState } from "react";
import { useSession } from "next-auth/react";
// import { useDropzone } from "react-dropzone";
import Button from "@/admin/atoms/Button";
import ModuleQuizEditAndDeleteFrame from "@/admin/atoms/ModuleQuizEditAndDeleteFrame";
import ToggleSwitch from "@/admin/atoms/ToggleSwitch";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import {
  addNewModuleAndQuestions,
  updateCourseDuration,
} from "src/pages/api/course-manager";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
// import CourseManagementFileUploader from "@/admin/organisms/CourseManagementFileUploader";
import DurationPicker from "@/admin/atoms/DurationPicker";
import ToolTip from "@/admin/atoms/ToolTip";
import FileUploadCourseLibrary from "@/admin/organisms/FileUploadCourseLibrary";
import { addCourseDurations } from "src/pages/api/user";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";
import Backdrop from "../../Backdrop";
import AddQuestionModal from "../../AddQuestionModal";
import { QuestionArray } from "../AddQuestions/AddQuestions.type";
import { ViewModuleFrameAddNewTaskProp } from "./ViewModuleFrameAddNewTask.type";
import styles from "./ViewModuleFrameAddNewTask.module.css";

function ViewModuleFrameAddNewTask(
  props: ViewModuleFrameAddNewTaskProp
): JSX.Element {
  const {
    index,
    moduleInstance,
    userDetails,
    setAddMoreModule,
    refreshContent,
    isMobile,
    moduleNumber,
  } = props;

  const { data: session } = useSession();
  console.log("module instance1111111111111hhh1........", moduleInstance);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentModuleQuestions, setCurrentModuleQuestions] = useState<any[]>(
    []
  );
  const [displayModuleModal, setDisplayModuleModal] = useState(false);
  const [displayDeleteSuceessful, setDisplayDeleteSuccessful] = useState(false);
  const [displaySaveSuceessful, setDisplaySaveSuccessful] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editIndex, setEditIndex] = useState(0);
  const [displayDeleteQuestions, setDisplayDeleteQuestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  // const [questionId, setQuestionId] = useState(0)
  const [questionNumber, setQuestionNumber] = useState(0);
  const [allQuestions, setAllQuestions] = useState<QuestionArray[]>([]);

  // const { getRootProps, getInputProps } = useDropzone();

  const [quizDuration, setQuizDuration] = useState("");

  const [quizPassMark, setQuizPassMark] = useState("");
  const [quizPassMarkIsEmpty] = useState(false);
  const [taskIsWithModule] = useState(true);
  const [rotate, setRotate] = useState(true);
  const [toggleState, setToggleState] = useState(false);

  const [moduleTitle, setModuleTitle] = useState("");
  const [moduleTitleIsEmpty] = useState(false);

  //  const [contentPosition4Module, setContentPosition4Module] = useState(0);
  // const [contentPositionIsEmpty] = useState(false);
  const [contentDuration4Module, setContentDuration4Module] = useState("");

  const deleteSuccessful = () => {
    setDisplayDeleteSuccessful(false);
  };

  const deleteModule = () => {
    setDisplayModuleModal(false);
    setDisplayDeleteSuccessful(true);
  };

  const saveSuccessful = () => {
    setDisplaySaveSuccessful(false);
  };

  const deleteQuestionMain = () => {
    console.log("delete action goes here......");
  };

  const [uploadedFile, setUploadedFile] = useState<File>();

  console.log(">>>>>>>>", uploadedFile);

  const deleteModuleQuiz = () => {
    setDisplayDeleteQuestions(true);
  };
  const [displayQuestionModal, setDisplayQuestionModal] = useState(false);

  const viewModuleQuestion = (questionIndex: number, questionId: number) => {
    setEditIndex(questionIndex);
    const targetQuestion = currentModuleQuestions.filter(
      (questionFilter: any) => questionFilter.id === questionId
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

    setEditMode(true);
    setDisplayQuestionModal(true);
  };

  const addNewTaskToModule = (newCourseDuration: string) => {
    setIsLoading(true);
    addNewModuleAndQuestions(
      userDetails.userToken,
      moduleInstance.id,
      Number(localStorage.getItem("editCourseId")),
      moduleTitle,
      Number(moduleNumber),
      contentDuration4Module,
      taskIsWithModule,
      "",
      `${uploadedFile?.type}`,
      toggleState,
      moduleTitle,
      quizDuration,
      quizPassMark,
      currentModuleQuestions,
      userDetails.tenant_id,
      // uploadedFile,
      userDetails.tenent,
      session?.user.user.token.token.email,
      `${uploadedFile?.size}`,
      `${uploadedFile?.name}`
    ).then(() => {
      updateCourseDuration(
        Number(`${localStorage.getItem("editCourseId")}`),
        newCourseDuration,
        userDetails.userToken
      ).then(() => {
        setIsLoading(false);

        if (refreshContent) {
          refreshContent();
        }

        setDisplaySaveSuccessful(true);
        setTimeout(() => {
          setDisplaySaveSuccessful(false);
          setRotate(false);
          setAddMoreModule(false);
        }, 1300);
      });
    });
  };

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
          currentModuleQuestions={currentModuleQuestions}
          setCurrentModuleQuestions={setCurrentModuleQuestions}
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
          rotate ? "h-auto pt-10 pb-6 visible" : "h-0 invisible"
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
                setAddMoreModule(false);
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
          <div className="w-[80%] phone:w-full mt-6 phone:flex phone:flex-col">
            <div className="w-full">
              <CrestAgileInput
                variant="text"
                height="medium"
                width="full"
                getInputedValue={setModuleTitle}
                value={moduleTitle}
                label="Title"
                required
                isEmpty={moduleTitleIsEmpty}
                placeholder="Placeholder input"
              />
            </div>

            <div className="w-full flex mt-4 phone:flex-col">
              <div className="w-full phone:w-full ">
                <div className="text-[#262626] text-[16px] font-medium">
                  Position
                </div>
                <div className="w-full relative h-[45px] flex items-center px-2 text-[#979797] border-[1px] border-[#DEDEDE] rounded-[4px]">
                  {moduleNumber}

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
                  name="newcontentDuration"
                  addToolTip
                  toolTipTitle="Task Duration"
                  toolTipContent="This indicates the time estimated (Content +Quiz) to complete the task by the participants "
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
          <div className="w-[80%] text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
            Task Content<span className="text-red-500 ml-2 ">*{}</span>
          </div>

          {/* <CourseManagementFileUploader
            type="video"
            mkv
            mp4
            webp
            maximumFileSize="2GB"
            uploadFile={setUploadedFile}
            uploadedFileName={uploadedFile}
            fileUploadSuccess={false}
            deleteUploadFile={() => {}}
          /> */}

          <FileUploadCourseLibrary
            id={`task-file-upload${moduleNumber}`}
            type="videoAndPdf"
            mkv
            mp4
            webp
            pdf
            maximumFileSize="2GB"
            fileSize={`${uploadedFile?.size}` || ""}
            uploadedFileSize={() => {}}
            fileUploaded={uploadedFile}
            uploadFile={setUploadedFile}
            uploadedFileName={
              uploadedFile === undefined ? "undefined" : uploadedFile.name
            }
            fileUploadSuccess={false}
            deleteUploadFile={() => {}}
            progress={0}
            totalToUpload={""}
            alreadyUploaded
            timeLeft={""}
            uploading={false}
            setContentDuration={setContentDuration4Module}
          />
        </div>

        <div className="w-full h-auto mx-auto  mt-8 ">
          <ToggleSwitch
            value={toggleState}
            onChange={() => {
              setToggleState(!toggleState);
            }}
            idTrack=""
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
                  {"Task 1 Quiz details"}
                </div>
              </div>

              <div className="w-[80%]  flex justify-between phone:justify-start phone:flex-col items-center phone:w-full mt-6">
                <div className="w-[47%] phone:w-full">
                  <DurationPicker
                    setDuration={setQuizDuration}
                    duration={quizDuration}
                    name="newQuizDuration"
                    addToolTip
                    toolTipTitle="Quiz Duration"
                    toolTipContent="This indicates the time allocated to complete the quiz by the participants "
                  />
                  {/* <CrestAgileInput
                    variant="text"
                    height="medium"
                    width="full"
                    getInputedValue={setQuizDuration}
                    value={quizDuration}
                    label="Duration"
                    required
                    isEmpty={quizDurationIsEmpty}
                    placeholder="Placeholder Text"
                  /> */}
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
              currentModuleQuestions.length < 1 ? (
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

                  {currentModuleQuestions.length > 0
                    ? currentModuleQuestions.map(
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

        <div className="w-full flex justify-between phone:justify-start phone:flex-col items-center phone:w-full phone:mt-4 mt-8">
          <div className="phone:w-full">
            {toggleState && currentModuleQuestions.length > 0 && (
              <Button
                variant="secondaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                onClick={() => {
                  setEditMode(false);
                  setDisplayQuestionModal(true);
                }}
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
          <div className=" h-12 phone:w-full phone:mt-2 ">
            <Button
              variant="primaryPrimaryTwo500"
              width={isMobile ? "full" : "normal"}
              onClick={() => {
                let totalDuration = addCourseDurations(
                  toggleState
                    ? `${localStorage.getItem("tempDuration")}`
                    : "00:00:00",
                  contentDuration4Module
                );
                if (
                  localStorage.getItem("course-duration") !== undefined &&
                  localStorage.getItem("course-duration") !== "" &&
                  localStorage.getItem("course-duration") !== null
                ) {
                  totalDuration = addCourseDurations(
                    `${localStorage.getItem("course-duration")}`,
                    totalDuration
                  );
                }
                localStorage.setItem("newCourseDuration", totalDuration);

                addNewTaskToModule(totalDuration);
              }}
            >
              <p className="px-2 phone:w-full">Save Changes</p>
            </Button>
          </div>
        </div>

        <div className="w-full  border mt-4" />
      </div>
    </div>
  );
}

export default ViewModuleFrameAddNewTask;
