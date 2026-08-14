import styles from "./ModuleQuizEditAndDeleteFrame.module.css";

type EditQuizesProps = {
  index: number;
  question: any;
  viewModuleQuestion: (arg: number, arg2: number) => void;
  deleteModuleQuiz: (arg: number, arg2: number) => void;
};

function ModuleQuizEditAndDeleteFrame(props: EditQuizesProps): JSX.Element {
  const { index, question, viewModuleQuestion, deleteModuleQuiz } = props;
  console.log("TESTING QUESTION...", question);

  return (
    <div className={styles.frame}>
      <span>
        Question {index + 1} | {question.question}
      </span>
      <span className="flex">
        <div
          className="w-8 h-8 cursor-pointer"
          tabIndex={0}
          role="button"
          onKeyDown={() => {}}
          onClick={() => {
            viewModuleQuestion(index, question.id);
          }}
        >
          <img
            src="/icons/EditQuestionIcon.svg"
            width={32}
            height={32}
            alt="edit question"
          />
        </div>
        <div
          className="w-8 h-8 ml-4 cursor-pointer"
          tabIndex={0}
          role="button"
          onKeyDown={() => {}}
          onClick={() => {
            deleteModuleQuiz(index, question.id);
          }}
        >
          <img
            src="/icons/DeleteQuestionIcon.svg"
            width={32}
            height={32}
            alt="delete question"
          />
        </div>
      </span>
    </div>
  );
}

export default ModuleQuizEditAndDeleteFrame;
