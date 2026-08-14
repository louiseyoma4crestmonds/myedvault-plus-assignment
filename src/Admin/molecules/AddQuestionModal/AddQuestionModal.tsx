import { useEffect, useState } from "react";

import LoadingState from "@/sharedComponents/atoms/LoadingState";
import {
  addNewModuleQuestions,
  createModuleQuiz,
  getModuleQuizQuestionsById,
  updateModuleQuizQuestions,
} from "src/pages/api/course-manager";
import Button from "../../atoms/Button";
import Backdrop from "../Backdrop";
import {
  MultiChoiceType,
  QuestionType,
} from "../CourseManagerComponents/AddQuestions/AddQuestions.type";
import ProcessSuccessfulModal from "../../atoms/ProcessSuccessfulModal";
// import { ModeVariant } from "../CourseManagerComponents/AddTaskDetails/AddTaskDetails.type";
import { AddQuestionModalProp } from "./AddQuestionModal.type";
import styles from "./AddQuestionModal.module.css";

function AddQuestionModal(props: AddQuestionModalProp): JSX.Element {
  const {
    questionNumber,
    setQuestionNumber,
    allQuestions,
    setAllQuestions,
    setDisplayQuestionModal,
    currentModuleQuestions,
    setCurrentModuleQuestions,
    editMode,
    editIndex,
    quizQuestions,
    taskIsWithModule,
    setQuizQuestions,
    userDetails,
    moduleInstance,
    quizPassMark,
    quizDuration,
    updateEnableSave,
  } = props;

  // console.log("quizQuestions ..............", editMode);

  const [width, setWidth] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);

  function handleWindowSizeChange() {
    setWidth(window.innerWidth);
  }
  useEffect(() => {
    setWidth(window.innerWidth);
    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  const isMobile = width <= 768;

  const [mainQuestion, setMainQuestion] = useState(
    editMode
      ? taskIsWithModule
        ? currentModuleQuestions.length > 0
          ? currentModuleQuestions[editIndex].question
          : ""
        : currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].question
        : ""
      : ""
  );
  const [mainMultiChoice, setMainMultiChoice] = useState(
    editMode
      ? currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].option_is_boolean === false
        : true
      : true
  );
  const [mainBooleanChoice, setMainMBooleanChoice] = useState(
    editMode
      ? currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].option_is_boolean === true
        : false
      : false
  );
  const [mainOption1, setMainOption1] = useState(
    editMode
      ? taskIsWithModule
        ? currentModuleQuestions.length > 0
          ? currentModuleQuestions[editIndex].option_1
          : ""
        : currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].option_1
        : ""
      : ""
  );
  const [mainOption2, setMainOption2] = useState(
    editMode
      ? taskIsWithModule
        ? currentModuleQuestions.length > 0
          ? currentModuleQuestions[editIndex].option_2
          : ""
        : currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].option_2
        : ""
      : ""
  );
  const [mainOption3, setMainOption3] = useState(
    editMode
      ? taskIsWithModule
        ? currentModuleQuestions.length > 0
          ? currentModuleQuestions[editIndex].option_3
          : ""
        : currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].option_3
        : ""
      : ""
  );
  const [mainOption4, setMainOption4] = useState(
    editMode
      ? taskIsWithModule
        ? currentModuleQuestions.length > 0
          ? currentModuleQuestions[editIndex].option_4
          : ""
        : currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].option_4
        : ""
      : ""
  );
  const [mainAnswer, setMainAnswer] = useState(
    editMode
      ? currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].correct_option
        : ""
      : ""
  );

  // const [displayPastQuestions, setDisplayPastQuestions] = useState(false);
  const [currentQuestionNumber, setCurrentQuestionNumber] = useState(1);
  const [booleanOption, setBooleanOption] = useState(
    editMode
      ? currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].option_is_boolean === true
        : false
      : false
  );
  const [option1Checked, setOption1Checked] = useState(
    editMode
      ? currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].correct_option === "option_1"
        : false
      : false
  );
  const [option2Checked, setOption2Checked] = useState(
    editMode
      ? currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].correct_option === "option_2"
        : false
      : false
  );
  const [option3Checked, setOption3Checked] = useState(
    editMode
      ? currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].correct_option === "option_3"
        : false
      : false
  );
  const [option4Checked, setOption4Checked] = useState(
    editMode
      ? currentModuleQuestions.length > 0
        ? currentModuleQuestions[editIndex].correct_option === "option_4"
        : false
      : false
  );

  const [questionErr, setQuestionErr] = useState(false);
  const [colorSet, setColorSet] = useState(["#c2c2c2", "#c2c2c2"]);
  const [displaySaveSuccessfully, setDisplaySaveSuccessfully] = useState(false);

  const closeSaveModal = () => {
    setDisplaySaveSuccessfully(false);
  };

  const resetBooleanFocus = (index2: number) => {
    setColorSet(
      colorSet.map((x, index) => {
        if (index === index2) {
          return "#4856DD";
        }
        return "#c2c2c2";
      })
    );
  };
  useEffect(() => {
    const obj: MultiChoiceType = {};
    obj[questionNumber] = false;
  }, []);

  const resetCheckedOption = (options: string) => {
    setOption1Checked(options === "option_1");
    setOption2Checked(options === "option_2");
    setOption3Checked(options === "option_3");
    setOption4Checked(options === "option_4");
  };

  const resetFields = () => {
    setBooleanOption(false);
    setMainQuestion("");
    setMainMultiChoice(true);
    setMainMBooleanChoice(false);

    setMainOption1("");
    setMainOption2("");
    setMainOption3("");
    setMainOption4("");
    setMainAnswer("");
    resetCheckedOption("new");
    resetBooleanFocus(0);
  };

  const editModuleQuestion = () => {
    setIsLoading(true);

    if (currentModuleQuestions.length < 1) {
      createModuleQuiz(
        moduleInstance.id,
        moduleInstance.title,
        quizDuration || "",
        quizPassMark || "",
        userDetails.userToken
      ).then((moduleQuizResponse) => {
        //  console.log("testing module quiz response",moduleQuizResponse.data.data.id)

        addNewModuleQuestions(
          userDetails.userToken,
          moduleQuizResponse.data.data.id,
          {
            id: 0,
            question: mainQuestion,
            option_1: mainOption1,
            option_2: mainOption2,
            option_3: mainOption3,
            option_4: mainOption4,
            option_is_boolean: mainBooleanChoice,
            correct_option: mainAnswer,
          }
        ).then((questionResponse) => {
          // console.log("question response ddddddddd", questionResponse);
          if (questionResponse.data.message === "success") {
            getModuleQuizQuestionsById(
              moduleQuizResponse.data.data.id,
              userDetails.userToken
            ).then((questionUpdateResponse) => {
              // console.log("question response ffffff", questionUpdateResponse);

              setCurrentModuleQuestions(questionUpdateResponse.data.data);

              setQuizQuestions(questionUpdateResponse.data.data);
              setDisplaySaveSuccessfully(true);
              setTimeout(() => {
                setDisplaySaveSuccessfully(false);
                setDisplayQuestionModal(false);
              }, 1300);
            });
          }
        });
      });
    } else {
      updateModuleQuizQuestions(
        {
          id: currentModuleQuestions[editIndex].id,
          question: mainQuestion,
          option1: mainOption1,
          option2: mainOption2,
          option3: mainOption3,
          option4: mainOption4,
          option_is_boolean: mainBooleanChoice,
          correct_option: mainAnswer,
        },
        userDetails.userToken
      ).then((updateQuestionResponse) => {
        //  console.log("updateQuestionResponse>>>>",updateQuestionResponse)
        setIsLoading(false);
        if (
          updateQuestionResponse.data.message ===
          "Module Question Updated Successfully"
        ) {
          getModuleQuizQuestionsById(
            currentModuleQuestions[0].quiz.id,
            userDetails.userToken
          ).then((questionUpdateResponse) => {
            setQuizQuestions(questionUpdateResponse.data.data);

            setCurrentModuleQuestions(questionUpdateResponse.data.data);

            setDisplaySaveSuccessfully(true);
            setTimeout(() => {
              setDisplaySaveSuccessfully(false);
              setDisplayQuestionModal(false);
            }, 1300);
          });
        }
      });
    }
  };

  const addQuestion = (addAnother: boolean) => {
    if (mainQuestion === "") {
      setQuestionErr(true);
    } else {
      setQuestionErr(false);
      if (editMode) {
        if (setQuizQuestions) {
          setQuizQuestions(
            quizQuestions.map((questions: any) => {
              if (questions.id === currentModuleQuestions[editIndex].id) {
                if (taskIsWithModule) {
                  return {
                    id: questions.id,
                    question: mainQuestion,
                    option1: mainOption1,
                    option2: mainOption2,
                    option3: mainOption3,
                    option4: mainOption4,
                    option_is_boolean: mainBooleanChoice,
                    correct_option: mainAnswer,
                  };
                }
                return {
                  id: questions.id,
                  question: mainQuestion,
                  option_1: mainOption1,
                  option_2: mainOption2,
                  option_3: mainOption3,
                  option_4: mainOption4,
                  option_is_boolean: mainBooleanChoice,
                  correct_option: mainAnswer,
                };
              }

              return questions;
            })
          );
        }
      } else if (taskIsWithModule) {
        setCurrentModuleQuestions([
          ...currentModuleQuestions,
          {
            id: questionNumber,
            question: mainQuestion,
            option_1: mainOption1,
            option_2: mainOption2,
            option_3: mainOption3,
            option_4: mainOption4,
            option_is_boolean: booleanOption,
            correct_option: mainAnswer,
          },
        ]);

        setAllQuestions([
          ...allQuestions,
          {
            id: questionNumber,
            question: mainQuestion,
            option1: mainOption1,
            option2: mainOption2,
            option3: mainOption3,
            option4: mainOption4,
            option_is_boolean: booleanOption,
            correct_option: mainAnswer,
          },
        ]);
      } else if (setQuizQuestions) {
        setQuizQuestions([
          ...quizQuestions,
          {
            id: questionNumber,
            question: mainQuestion,
            option_1: mainOption1,
            option_2: mainOption2,
            option_3: mainOption3,
            option_4: mainOption4,
            option_is_boolean: booleanOption,
            correct_option: mainAnswer,
          },
        ]);
      }

      resetFields();
      //  setDisplayPastQuestions(true);
      setCurrentQuestionNumber(currentQuestionNumber + 1);
      setQuestionNumber(questionNumber + 1);

      setDisplaySaveSuccessfully(true);
      setTimeout(() => {
        if (!addAnother) {
          closeSaveModal();
          setDisplayQuestionModal(false);
          if (updateEnableSave) {
            updateEnableSave();
          }
        } else {
          setDisplaySaveSuccessfully(false);
          if (updateEnableSave) {
            updateEnableSave();
          }
        }
      }, 1300);
    }
  };

  const setQuestionType = (value: string) => {
    // console.log("set value",value)
    setBooleanOption(value === "boolean");
    setMainMBooleanChoice(value === "boolean");
    setMainMultiChoice(value === "multiple");
  };

  const getViewArea = () => {
    const element = document.getElementById("addQuestionInnerFrame");
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Backdrop>
      <div className="w-full h-full overflow-y-auto flex justify-center">
        <div className="w-[55%] phone:w-full phone:mx-2 my-8">
          <div className={styles.frame}>
            {isLoading && (
              <Backdrop>
                <LoadingState />
              </Backdrop>
            )}
            {displaySaveSuccessfully && (
              <ProcessSuccessfulModal
                closeModal={closeSaveModal}
                action={"Saved"}
              />
            )}

            <div className={styles.innerFrame} id="addQuestionInnerFrame">
              <div className={styles.questionHolder}>
                <div className={styles.questionTitleBar}>
                  <span>{`${
                    taskIsWithModule ? "Task" : "Module"
                  } 1 Quiz Questions `}</span>
                  <div
                    className=" w-6 h-6 cursor-pointer "
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {}}
                    onClick={() => {
                      setDisplayQuestionModal(false);
                    }}
                  >
                    <img src="/icons/close-circle.svg" alt="close button" />
                  </div>
                </div>

                {
                  <div className={`${styles.questionFrame} h-auto visible`}>
                    <div className="mt-5">
                      <div className="w-full mt-10 flex flex-col">
                        <div className="text-neutral-800 text-xl phone:text-base font-medium ">
                          Question Type
                        </div>
                        <div className="text-[#555555] mt-3 mb-6 text-base phone:text-sm font-normal">
                          Select the format for this question based on the type
                          of response you expect from users.
                        </div>

                        <div className=" phone:w-full flex phone:flex-col  items-center ">
                          <div
                            className={`w-[25%] cursor-pointer pl-4 py-4 rounded border border-[${colorSet[0]}] phone:w-full flex items-center`}
                            role="button"
                            tabIndex={0}
                            onKeyDown={() => {}}
                            onClick={() => {
                              resetBooleanFocus(0);
                              setQuestionType("multiple");
                            }}
                          >
                            <input
                              type="radio"
                              name="question"
                              value="multiple"
                              checked={mainMultiChoice}
                              onChange={({ target }) => {
                                setQuestionType(target.value);
                              }}
                              defaultChecked
                              className="w-4 h-4 bg-white rounded-full border-4 border-violet-700 accent-[#4856DD]"
                            />
                            <div className="ml-2 text-sm">Multiple Choice</div>
                          </div>
                          <div
                            className={`w-[25%] cursor-pointer  pl-4 py-4 rounded border border-[${colorSet[1]}] phone:w-full phone:ml-0 phone:mt-4 flex items-center ml-5`}
                            tabIndex={0}
                            role="button"
                            onKeyDown={() => {}}
                            onClick={() => {
                              resetBooleanFocus(1);
                              setQuestionType("boolean");
                            }}
                          >
                            <input
                              type="radio"
                              name="question"
                              value="boolean"
                              checked={mainBooleanChoice}
                              onChange={({ target }) => {
                                setQuestionType(target.value);
                              }}
                              className="w-4 h-4 bg-white rounded-full border-4 border-violet-700 accent-[#4856DD]"
                            />
                            <div className="ml-2 text-sm">Dual-Choice</div>
                          </div>
                        </div>
                      </div>

                      <div className="w-full h-[0px] my-8 mb-4 border border-neutral-200" />
                      <div className="w-full flex items-center text-gray-900 text-sm font-medium leading-[21px]">
                        Question{" "}
                        {questionErr && (
                          <span className="ml-4 text-xs text-red-500">
                            This field is required
                          </span>
                        )}
                      </div>
                      <div className="w-full">
                        <div className="w-full">
                          <textarea
                            className={styles.textAreaStyle}
                            name="question"
                            id="question"
                            value={mainQuestion}
                            placeholder="Write text here..."
                            onChange={({ target }) => {
                              const obj: QuestionType = {};
                              obj[questionNumber] = target.value;
                              setMainQuestion(target.value);
                            }}
                          />
                        </div>

                        <div className="w-full h-[0px] my-8 mb-4 border border-neutral-200" />
                      </div>

                      <div className="w-full mt-4">
                        <div className="w-full mt-6">
                          <div className="w-full text-neutral-700 text-base font-semibold font-['GT Walsheim Pro'] leading-normal">
                            Option 1
                          </div>
                          <textarea
                            className="w-full h-62 text-[#262626]  text-sm font-normal outline-none px-3 py-1.5 bg-neutral-50 rounded border border-neutral-200 justify-start items-center gap-1 inline-flex "
                            name="option1"
                            id="option1"
                            placeholder="Placeholder input"
                            value={mainOption1}
                            onChange={({ target }) => {
                              setMainOption1(target.value);
                            }}
                          />
                        </div>
                      </div>
                      <div className="w-full  mt-4">
                        <div className="w-full mt-6">
                          <div className="w-full text-neutral-700 text-base font-semibold font-['GT Walsheim Pro'] leading-normal">
                            Option 2
                          </div>
                          <textarea
                            className="w-full h-62 text-[#262626]   text-sm font-normal outline-none px-3 py-1.5 bg-neutral-50 rounded border border-neutral-200 justify-start items-center gap-1 inline-flex "
                            name="option2"
                            id="option2"
                            placeholder="Placeholder input"
                            value={mainOption2}
                            onChange={({ target }) => {
                              setMainOption2(target.value);
                            }}
                          />
                        </div>
                      </div>

                      {!booleanOption && (
                        <div className="w-full mt-4 ">
                          <div className="w-full mt-6">
                            <div className="w-full text-neutral-700 text-base font-semibold font-['GT Walsheim Pro'] leading-normal">
                              Option 3
                            </div>
                            <textarea
                              className="w-full h-62 text-[#262626]  text-sm font-normal outline-none px-3 py-1.5 bg-neutral-50 rounded border border-neutral-200 justify-start items-center gap-1 inline-flex "
                              name="option3"
                              id="option3"
                              placeholder="Placeholder input"
                              value={mainOption3}
                              onChange={({ target }) => {
                                setMainOption3(target.value);
                              }}
                            />
                          </div>
                        </div>
                      )}

                      {!booleanOption && (
                        <div className="w-full mt-4 ">
                          <div className="w-full mt-6">
                            <div className="w-full text-neutral-700 text-base font-semibold font-['GT Walsheim Pro'] leading-normal">
                              Option 4
                            </div>
                            <textarea
                              className="w-full h-62 text-[#262626] text-sm font-normal outline-none px-3 py-1.5 bg-neutral-50 rounded border border-neutral-200 justify-start items-center gap-1 inline-flex "
                              name="option4"
                              id="option4"
                              value={mainOption4}
                              placeholder="Placeholder input"
                              onChange={({ target }) => {
                                setMainOption4(target.value);
                              }}
                            />
                          </div>
                        </div>
                      )}
                      <div className="w-full h-[0px] my-8  border border-neutral-200" />

                      <div className="w-full  h-11 px-4 py-2.5 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
                        <div className="text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                          Correct Option
                        </div>
                      </div>

                      {/* <div className="w-0 h-0 invisible phone:w-full phone:h-full phone:visible">
            <CrestAgileInput
              variant="select"
              height="small"
              width="full"
              getInputedValue={setOptionTitle}
              value={optionTitle}
              selectOptions={[
                "Option 1",
                "Option 2",
                "Option 3",
                "Option 4",
              ]}
              label="Correct Option"
              required
            />
          </div> */}

                      <div className="w-[80%] phone:w-full mt-4 py-4 grid-cols-4 grid gap-4 phone:flex phone:flex-col">
                        <div className="flex items-center">
                          <input
                            type="radio"
                            name="option"
                            value="option_1"
                            id="anwser1"
                            checked={option1Checked}
                            className={styles.optionRadio}
                            onChange={({ target }) => {
                              resetCheckedOption(target.value);
                              setMainAnswer(target.value);
                            }}
                            //  ref={ref1}
                          />
                          <div className={styles.optionTextStyle}>Option 1</div>
                        </div>
                        <div className="flex items-center">
                          <input
                            type="radio"
                            name="option"
                            id="anwser2"
                            value="option_2"
                            checked={option2Checked}
                            onChange={({ target }) => {
                              resetCheckedOption(target.value);
                              setMainAnswer(target.value);
                            }}
                            className={styles.optionChecked}
                            //    ref={ref2}
                          />
                          <div className={styles.optionTextStyle}>Option 2</div>
                        </div>
                        {!booleanOption && (
                          <div className="flex items-center">
                            <input
                              type="radio"
                              name="option"
                              value="option_3"
                              id="anwser3"
                              checked={option3Checked}
                              onChange={({ target }) => {
                                resetCheckedOption(target.value);
                                setMainAnswer(target.value);
                              }}
                              className={styles.optionRadio}
                              //      ref={ref3}
                            />
                            <div className={styles.optionTextStyle}>
                              Option 3
                            </div>
                          </div>
                        )}
                        {!booleanOption && (
                          <div className="flex items-center">
                            <input
                              type="radio"
                              name="option"
                              value="option_4"
                              id="anwser4"
                              checked={option4Checked}
                              onChange={({ target }) => {
                                resetCheckedOption(target.value);
                                setMainAnswer(target.value);
                              }}
                              className={styles.optionRadio}
                            />
                            <div className={styles.optionTextStyle}>
                              Option 4
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="w-full h-[10%] ">
                        <div className={styles.buttomArea}>
                          <span className="phone:w-full flex items-center phone:flex-col-reverse phone:gap-2">
                            {!editMode && (
                              <span className="phone:w-full mr-2 phone:mr-0">
                                <Button
                                  variant="secondaryPrimaryTwo500"
                                  width={isMobile ? "full" : "normal"}
                                  onClick={() => {
                                    addQuestion(true);
                                    getViewArea();
                                  }}
                                >
                                  <p className="py-1.5 phone:w-full">
                                    Save and Add another Question
                                  </p>
                                </Button>
                              </span>
                            )}

                            <Button
                              variant="primaryPrimaryTwo500"
                              width={isMobile ? "full" : "normal"}
                              id="Save-questions"
                              onClick={() => {
                                //     console.log("bbbbbbbbbbbb",editMode,taskIsWithModule)
                                if (editMode && taskIsWithModule) {
                                  editModuleQuestion();
                                } else {
                                  addQuestion(false);
                                }
                              }}
                            >
                              <p className="w-full ">
                                {editMode ? "Save Changes" : "Save"}
                              </p>
                            </Button>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default AddQuestionModal;
