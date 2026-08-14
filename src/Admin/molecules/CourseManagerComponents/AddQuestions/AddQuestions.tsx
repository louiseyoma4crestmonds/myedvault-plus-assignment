import { useEffect, useState } from "react";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import { updateModuleQuizQuestions } from "src/pages/api/course-manager";
import Backdrop from "../../Backdrop";

import {
  AddQuestionProps,
  MultiChoiceType,
  QuestionType,
} from "./AddQuestions.type";

import styles from "./AddQuestions.module.css";

function AddQuestions(props: AddQuestionProps): JSX.Element {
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
  } = props;

  // console.log("pop questions...........",quizQuestions)

  const [width, setWidth] = useState<number>(0);

  function handleWindowSizeChange() {
    setWidth(window.innerWidth);
  }
  useEffect(() => {
    //  localStorage.setItem("current-tab","Course Manager")
    //  localStorage.setItem("sub-nav","All Courses")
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
        ? currentModuleQuestions[editIndex].question
        : currentModuleQuestions[editIndex].question
      : ""
  );
  const [mainMultiChoice, setMainMultiChoice] = useState(
    editMode
      ? currentModuleQuestions[editIndex].option_is_boolean === false
      : true
  );
  const [mainBooleanChoice, setMainMBooleanChoice] = useState(
    editMode
      ? currentModuleQuestions[editIndex].option_is_boolean === true
      : false
  );
  const [mainOption1, setMainOption1] = useState(
    editMode
      ? taskIsWithModule
        ? currentModuleQuestions[editIndex].option1
        : currentModuleQuestions[editIndex].option_1
      : ""
  );
  const [mainOption2, setMainOption2] = useState(
    editMode
      ? taskIsWithModule
        ? currentModuleQuestions[editIndex].option2
        : currentModuleQuestions[editIndex].option_2
      : ""
  );
  const [mainOption3, setMainOption3] = useState(
    editMode
      ? taskIsWithModule
        ? currentModuleQuestions[editIndex].option3
        : currentModuleQuestions[editIndex].option_3
      : ""
  );
  const [mainOption4, setMainOption4] = useState(
    editMode
      ? taskIsWithModule
        ? currentModuleQuestions[editIndex].option4
        : currentModuleQuestions[editIndex].option_4
      : ""
  );
  const [mainAnswer, setMainAnswer] = useState(
    editMode ? currentModuleQuestions[editIndex].correct_option : ""
  );

  const [currentQuestionNumber, setCurrentQuestionNumber] = useState(1);
  const [booleanOption, setBooleanOption] = useState(
    editMode
      ? currentModuleQuestions[editIndex].option_is_boolean === true
      : false
  );
  const [option1Checked, setOption1Checked] = useState(
    editMode
      ? currentModuleQuestions[editIndex].correct_option === "option_1"
      : false
  );
  const [option2Checked, setOption2Checked] = useState(
    editMode
      ? currentModuleQuestions[editIndex].correct_option === "option_2"
      : false
  );
  const [option3Checked, setOption3Checked] = useState(
    editMode
      ? currentModuleQuestions[editIndex].correct_option === "option_3"
      : false
  );
  const [option4Checked, setOption4Checked] = useState(
    editMode
      ? currentModuleQuestions[editIndex].correct_option === "option_4"
      : false
  );

  const [questionErr, setQuestionErr] = useState(false);
  // const [option1Err, setOption1Err] = useState(false)
  // const [option2Err, setOption2Err] = useState(false)

  const [colorSet, setColorSet] = useState(["#c2c2c2", "#c2c2c2"]);
  const [displaySaveSuccessfully, setDisplaySaveSuccessfully] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const closeSaveModal = () => {
    setDisplaySaveSuccessfully(false);
  };

  const resetBooleanFocus = (index2: number) => {
    setColorSet(
      colorSet.map((x, index) => {
        if (index === index2) {
          return "#663AC9";
        }
        return "#c2c2c2";
      })
    );
  };

  // const MenuItem = useMenuContext();
  // const setCrums = () => {
  //   if (mode === "New") {
  //     MenuItem.setNavMenuItem([
  //       "Home",
  //       "Course Manager",
  //       "LCreate Course",
  //       "Add Content",
  //       "Add Quiz Question",
  //     ]);
  //   } else {
  //     MenuItem.setNavMenuItem([
  //       "Home",
  //       "Course Manager",
  //       "Create Course",
  //       "Add Content",
  //       "Add Quiz Question",
  //     ]);
  //   }
  // };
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
    setMainQuestion("");
    setMainMultiChoice(true);
    setMainMBooleanChoice(false);
    setMainOption1("");
    setMainOption2("");
    setMainOption3("");
    setMainOption4("");
    setMainAnswer("");
    resetCheckedOption("new");
  };

  const editModuleQuestion = () => {
    setIsLoading(true);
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
      userDetails.token
    ).then((updateQuestionResponse) => {
      setIsLoading(false);
      if (
        updateQuestionResponse.data.message ===
        "Module Question Updated Successfully"
      ) {
        setDisplaySaveSuccessfully(true);
        setTimeout(() => {
          setDisplaySaveSuccessfully(false);
          setDisplayQuestionModal(false);
        }, 1300);
      }
    });
  };

  const addQuestion = (addAnother: boolean) => {
    if (mainQuestion === "") {
      setQuestionErr(true);
    }
    // else if(mainOption1===""){
    //   setOption1Err(true)
    // }
    // else if(mainOption2===""){
    //   setOption2Err(true)
    // }
    else {
      setQuestionErr(false);
      // setOption1Err(false)
      // setOption2Err(false)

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
            option1: mainOption1,
            option2: mainOption2,
            option3: mainOption3,
            option4: mainOption4,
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
            option1: mainOption1,
            option2: mainOption2,
            option3: mainOption3,
            option4: mainOption4,
            option_is_boolean: booleanOption,
            correct_option: mainAnswer,
          },
        ]);
      }

      resetFields();
      // setDisplayPastQuestions(true);
      setCurrentQuestionNumber(currentQuestionNumber + 1);
      setQuestionNumber(questionNumber + 1);

      setDisplaySaveSuccessfully(true);
      setTimeout(() => {
        if (!addAnother) {
          closeSaveModal();
          setDisplayQuestionModal(false);
        } else {
          setDisplaySaveSuccessfully(false);
        }
      }, 1300);
    }
  };

  // useEffect(() => {
  //   if (addNewQuestionState > 0 && mainQuestion !== "") {
  //     addQuestion();
  //   }
  // }, [addNewQuestionState]);

  const setQuestionType = (value: string) => {
    // console.log("set value",value)
    setBooleanOption(value === "boolean");
    setMainMBooleanChoice(value === "boolean");
    setMainMultiChoice(value === "multiple");
  };

  return (
    <div className={styles.frame}>
      {isLoading && (
        <Backdrop>
          <LoadingState />
        </Backdrop>
      )}
      {displaySaveSuccessfully && (
        <ProcessSuccessfulModal closeModal={closeSaveModal} action={"Saved"} />
      )}

      <div className={styles.innerFrame}>
        <div className={styles.questionHolder}>
          <div className={styles.questionTitleBar}>
            <span>{"Task 1 Quiz Questions "}</span>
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
                    Select the format for this question based on the type of
                    response you expect from users.
                  </div>

                  <div className=" phone:w-full flex phone:flex-col  items-center ">
                    <div
                      className={`w-[25%] cursor-pointer pl-4 py-4 rounded border border-[${colorSet[0]}] phone:w-full flex items-center`}
                      onClick={() => {
                        resetBooleanFocus(0);
                        setQuestionType("multiple");
                      }}
                      tabIndex={0}
                      role="button"
                      onKeyDown={() => {}}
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
                        className="w-4 h-4 bg-white rounded-full border-4 border-violet-700 accent-[#663AC9]"
                      />
                      <div className="ml-2 text-sm">Multiple Choice</div>
                    </div>
                    <div
                      className={`w-[25%] cursor-pointer  pl-4 py-4 rounded border border-[${colorSet[1]}] phone:w-full phone:ml-0 phone:mt-4 flex items-center ml-5`}
                      onClick={() => {
                        resetBooleanFocus(1);
                        setQuestionType("boolean");
                      }}
                      tabIndex={0}
                      role="button"
                      onKeyDown={() => {}}
                    >
                      <input
                        type="radio"
                        name="question"
                        value="boolean"
                        checked={mainBooleanChoice}
                        onChange={({ target }) => {
                          setQuestionType(target.value);
                        }}
                        className="w-4 h-4 bg-white rounded-full border-4 border-violet-700 accent-[#663AC9]"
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
                      className="w-full h-62 text-zinc-500 text-sm font-normal outline-none px-3 py-1.5 bg-neutral-50 rounded border border-neutral-200 justify-start items-center gap-1 inline-flex "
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
                      className="w-full h-62 text-zinc-500 text-sm font-normal outline-none px-3 py-1.5 bg-neutral-50 rounded border border-neutral-200 justify-start items-center gap-1 inline-flex "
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
                        className="w-full h-62 text-zinc-500 text-sm font-normal outline-none px-3 py-1.5 bg-neutral-50 rounded border border-neutral-200 justify-start items-center gap-1 inline-flex "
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
                        className="w-full h-62 text-zinc-500 text-sm font-normal outline-none px-3 py-1.5 bg-neutral-50 rounded border border-neutral-200 justify-start items-center gap-1 inline-flex "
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
                        checked={option3Checked}
                        onChange={({ target }) => {
                          resetCheckedOption(target.value);
                          setMainAnswer(target.value);
                        }}
                        className={styles.optionRadio}
                        //      ref={ref3}
                      />
                      <div className={styles.optionTextStyle}>Option 3</div>
                    </div>
                  )}
                  {!booleanOption && (
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="option"
                        value="option_4"
                        checked={option4Checked}
                        onChange={({ target }) => {
                          resetCheckedOption(target.value);
                          setMainAnswer(target.value);
                        }}
                        className={styles.optionRadio}
                      />
                      <div className={styles.optionTextStyle}>Option 4</div>
                    </div>
                  )}
                </div>

                <div className="w-full h-[10%] ">
                  <div className={styles.buttomArea}>
                    <span className="phone:w-full flex items-center phone:flex-col-reverse phone:gap-2">
                      {
                        <span className="phone:w-full mr-8 phone:mr-0">
                          <Button
                            variant="secondaryPrimaryTwo500"
                            width={isMobile ? "full" : "normal"}
                            onClick={() => {
                              addQuestion(true);
                              // setDisplaySaveSuccessfully(true)
                              // setTimeout(() => {
                              //   addQuestion()
                              //   setDisplaySaveSuccessfully(false)
                              //   resetFields()
                              // }, 1300);
                            }}
                          >
                            <p className="py-1.5">
                              Save and Add another Question
                            </p>
                          </Button>
                        </span>
                      }

                      <Button
                        variant="primaryPrimaryTwo500"
                        width={isMobile ? "full" : "normal"}
                        onClick={() => {
                          if (editMode && taskIsWithModule) {
                            editModuleQuestion();
                          } else {
                            addQuestion(false);
                          }
                        }}
                      >
                        <p className="w-full ">Save</p>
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
  );
}

export default AddQuestions;
