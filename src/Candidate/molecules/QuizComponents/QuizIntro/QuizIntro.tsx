import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "src/Candidate/atoms/Button";
import { QuizIntroType } from "./QuizIntro.type";
import styles from "./QuizIntro.module.css";

function QuizIntro(props: QuizIntroType): JSX.Element {
  const { startQuiz, quizTitle, passMark, quizSize, duration } = props;

  const [newPassMark, setNewPassMark] = useState(0);

  const getPassMark = (mark: string) => {
    if (mark.includes("-")) {
      const result = mark.split("-");
      setNewPassMark(Number(result[0]));
    } else {
      setNewPassMark(Number(mark));
    }
  };
  useEffect(() => {
    getPassMark(passMark);
  }, []);

  return (
    <div className={styles.frame}>
      <div className={styles.leftPane}>
        <img
          src="/icons/QuizIntroTop.svg"
          alt="quiz intro"
          className="w-full h-auto phone:rounded-tr-lg"
        />
        <div className={styles.leftInnerFrame}>
          <div className={styles.introText}>Crest Quiz</div>
          <div className="w-full flex justify-center">
            <img
              src="/icons/quizIntro.png"
              alt="quiz intro"
              className="w-52 h-48 mt-6 phone:mt-0"
            />
          </div>
        </div>
        <img
          src="/icons/QuizIntroBottom.svg"
          alt="quiz intro"
          className="w-full h-auto"
        />
      </div>
      <div className={styles.rightPane}>
        <div className={styles.topicText}>Topic</div>
        <div className={styles.topicText2}>{quizTitle}</div>
        <div className="mt-8 text-crest-red text-md phone:mt-6">
          Instruction
        </div>
        <div className="flex flex-row mt-4 items-center">
          <span>
            <Image
              src="/icons/BulletTickBlack.svg"
              alt="bullet tick"
              width={16}
              height={16}
            />
          </span>
          <span className={styles.textStyle3}>Complete All questions</span>
        </div>
        <div className="flex flex-row mt-2 items-center">
          <span>
            <Image
              src="/icons/BulletTickBlack.svg"
              alt="bullet tick"
              width={16}
              height={16}
            />
          </span>
          <span className={styles.textStyle3}>
            Your time is limited to {duration} minutes
          </span>
        </div>
        <div className="flex flex-row mt-2 items-center">
          <span>
            <Image
              src="/icons/BulletTickBlack.svg"
              alt="bullet tick"
              width={16}
              height={16}
            />
          </span>
          <span className={styles.textStyle3}>
            {quizSize} question{quizSize > 1 ? "s" : ""} total
          </span>
        </div>

        <div className={styles.bottonArea}>
          <div className="flex flex-row items-center phone:mb-4">
            <img
              src="/icons/icons2.svg"
              alt="pass icon"
              className="w-4 h-4 mr-2 ml-4 phone:ml-0"
            />
            <div>Score {newPassMark} and above to pass</div>
          </div>
          <span className="phone:w-full">
            <Button variant="primary" width="full" onClick={startQuiz}>
              <p className="px-6 w-full" id="quizIntroButton">
                {" "}
                Start{" "}
              </p>
            </Button>
          </span>
        </div>
      </div>
    </div>
  );
}
export default QuizIntro;
