import styles from "./ViewPastQuestionTop.module.css";

type ViewPastQuestionTopProps = {
  editQuestion: () => void;
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  index: number;
};

function ViewPastQuestionTop(props: ViewPastQuestionTopProps): JSX.Element {
  const { editQuestion, question, option1, option2, option3, option4, index } =
    props;

  return (
    <div className={styles.pastQuestionFrame}>
      <div className={styles.questionTitleBar}>
        <span>Question {index + 1}</span>
        <span className="flex">
          <div
            className="w-8 h-8 cursor-pointer"
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
            onClick={editQuestion}
          >
            <img
              src="icons/editQuestionButton.png"
              width={32}
              height={32}
              alt="edit question"
            />
          </div>
          <div className="w-8 h-8 ml-4 cursor-pointer">
            <img
              src="icons/deleteQuestionButton.png"
              width={32}
              height={32}
              alt="elete question"
            />
          </div>
        </span>
      </div>

      <div className="w-full px-10 phone:px-2">
        <div className="mt-4">{question}</div>

        <div className="w-full py-4 bg-neutral-100 rounded-lg px-8 phone:px-2 mt-4">
          <div className="flex items-center h-10 phone:h-auto">
            <input
              type="radio"
              name="question"
              className={styles.optionRadio}
            />
            <div className={styles.optionTextStyle}>{option1}</div>
          </div>
          <div className="flex items-center h-10 phone:h-auto">
            <input
              type="radio"
              name="question"
              className={styles.optionRadio}
            />
            <div className={styles.optionTextStyle}>{option2}</div>
          </div>
          <div className="flex items-center h-10 phone:h-auto">
            <input
              type="radio"
              name="question"
              className={styles.optionRadio}
            />
            <div className={styles.optionTextStyle}>{option3}</div>
          </div>
          <div className="flex items-center h-10 phone:h-auto">
            <input
              type="radio"
              name="question"
              className={styles.optionRadio}
            />
            <div className={styles.optionTextStyle}>{option4}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewPastQuestionTop;
