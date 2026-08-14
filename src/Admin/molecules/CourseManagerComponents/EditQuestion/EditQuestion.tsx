import { useState } from "react";
import Button from "@/admin/atoms/Button";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
// import { useMenuContext } from "src/contexts/context";
import styles from "./EditQuestion.module.css";

function EditQuestion(): JSX.Element {
  const [title, setTitle] = useState("");
  const [titleIsEmpty] = useState(false);

  // const [displayPastQuestions, setDisplayPastQuestions] = useState(false)

  // const MenuItem = useMenuContext();
  //   const setCrums = () => {
  //     if (mode === "New") {
  //       MenuItem.setNavMenuItem([
  //         "Home",
  //         "Learning Journey Manager",
  //         "Learning Objective",
  //         "First Learning Journey",
  //         "Add Quiz Question",
  //       ]);
  //     } else {
  //       MenuItem.setNavMenuItem([
  //         "Home",
  //         "Learning Journey Manager",
  //         "Learning Objective",
  //         "First Learning Journey",
  //         "Introduction to Agile",
  //       ]);
  //     }
  //   };
  //   useEffect(() => {
  //     if (setComponentTitle) {
  //       setComponentTitle("Add Quiz Questions");
  //     }
  //     setCrums();
  //   }, []);

  const [currentQuestionNumber] = useState(1);
  const [booleanOption, setBooleanOption] = useState(false);

  const setQuestionType = (value: string) => {
    // console.log("set value",value)
    setBooleanOption(value === "boolean");
  };

  return (
    <div className={styles.frame}>
      <div className={styles.innerFrame}>
        <div className={styles.questionHolder}>
          <div className={styles.questionTitleBar}>
            <span>Question {currentQuestionNumber}</span>
            <div className=" w-4 h-4 cursor-pointer " />
          </div>

          {
            <div className={`${styles.questionFrame} h-auto visible`}>
              <div className="mt-5">
                <div className="text-gray-900 text-sm font-medium leading-[21px]">
                  Question
                </div>
                <div className="w-full">
                  <div className="w-full">
                    <textarea
                      className={styles.textAreaStyle}
                      name="question"
                      id="question"
                      placeholder="Write text here..."
                    />
                  </div>
                  <div className="w-full h-[0px] mt-2 mb-4 border border-neutral-200" />
                  <div className="w-full ">
                    <div className="w-[35%] phone:w-full phone:flex-col flex items-center rounded border border-neutral-200 px-4 py-4">
                      <div className="phone:w-full flex items-center">
                        <input
                          type="radio"
                          name="question"
                          value="multiple"
                          onChange={({ target }) => {
                            setQuestionType(target.value);
                          }}
                          defaultChecked
                          className="w-4 h-4 bg-white rounded-full border-4 border-violet-700 accent-[#663AC9]"
                        />
                        <div className="ml-2 text-sm">Multiple Choice</div>
                      </div>
                      <div className="phone:w-full flex items-center ml-5 phone:ml-0 phone:mt-4">
                        <input
                          type="radio"
                          name="question"
                          value="boolean"
                          onChange={({ target }) => {
                            setQuestionType(target.value);
                          }}
                          className="w-4 h-4 bg-white rounded-full border-4 border-violet-700 accent-[#663AC9]"
                        />
                        <div className="ml-2 text-sm">Boolean</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full mt-4">
                  <CrestAgileInput
                    variant="text"
                    height="small"
                    width="full"
                    getInputedValue={setTitle}
                    value={title}
                    label="Option 1"
                    required={false}
                    isEmpty={titleIsEmpty}
                  />
                </div>
                <div className="w-full  mt-4">
                  <CrestAgileInput
                    variant="text"
                    height="small"
                    width="full"
                    getInputedValue={setTitle}
                    value={title}
                    label="Option 2"
                    required={false}
                    isEmpty={titleIsEmpty}
                  />
                </div>

                {!booleanOption && (
                  <div className="w-full mt-4 ">
                    <CrestAgileInput
                      variant="text"
                      height="small"
                      width="full"
                      getInputedValue={setTitle}
                      value={title}
                      label="Option 3"
                      required={false}
                      isEmpty={titleIsEmpty}
                    />
                  </div>
                )}

                {!booleanOption && (
                  <div className="w-full mt-4 ">
                    <CrestAgileInput
                      variant="text"
                      height="small"
                      width="full"
                      getInputedValue={setTitle}
                      value={title}
                      label="Option 4"
                      required={false}
                      isEmpty={titleIsEmpty}
                    />
                  </div>
                )}

                <div className=" w-full h-10  border-b " />
                <div className="w-full phone:invisible phone:h-0 h-11 px-4 py-2.5 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
                  <div className="text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                    Correct Option
                  </div>
                </div>

                <div className="invisible w-0 h-0 phone:visible phone:w-full phone:h-auto">
                  <CrestAgileInput
                    variant="select"
                    height="small"
                    width="full"
                    value={"Option 1"}
                    selectOptions={["Option 1"]}
                    getInputedValue={() => {}}
                    label="Correct Option"
                    required
                    isEmpty={false}
                  />
                </div>

                <div className="w-[80%] phone:invisible phone:w-0 phone:h-0 py-4 grid-cols-4 grid gap-4">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="option"
                      className={styles.optionRadio}
                    />
                    <div className={styles.optionTextStyle}>Option 1</div>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="option"
                      className={styles.optionRadio}
                    />
                    <div className={styles.optionTextStyle}>Option 2</div>
                  </div>
                  {!booleanOption && (
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="option"
                        className={styles.optionRadio}
                      />
                      <div className={styles.optionTextStyle}>Option 3</div>
                    </div>
                  )}
                  {!booleanOption && (
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="option"
                        className={styles.optionRadio}
                      />
                      <div className={styles.optionTextStyle}>Option 4</div>
                    </div>
                  )}
                </div>

                <div className="w-[20%] phone:w-full mt-8">
                  <span className="mr-8">
                    <Button variant="primaryPrimaryTwo500">
                      <p className="flex items-center py-1.5">
                        Delete Question
                      </p>
                    </Button>
                  </span>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  );
}

export default EditQuestion;
