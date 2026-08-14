import Image from "next/image";
import { ObjectiveCardSummaryProps } from "./ObjectiveCardSummary.types";
import styles from "./ObjectiveCardSummary.module.css";

function ObjectiveCardSummary(props: ObjectiveCardSummaryProps) {
  const { score, attempts, hasQuiz } = props;
  return (
    <div className={styles.objectiveFrame}>
      <div className={styles.objectiveFirstDiv}> </div>

      {hasQuiz && (
        <div className={styles.objectiveFirstDiv}>
          <div className="flex">
            {" "}
            <Image
              src="/icons/scoresIcon.svg"
              width={15}
              height={15}
              alt="score"
            />
          </div>
          <p className={styles.objectiveTextScore}>Score:</p>{" "}
          <span className={styles.objectiveSpan}> {score} </span>
        </div>
      )}
      {hasQuiz && <div className="bg-[#7B7B7B] w-0.5 h-4  phone:w-px " />}
      <div className={styles.objectiveFirstDiv}>
        {/* <div className="flex phone:hidden ">
          {" "}
          <Image src="/icons/scoresIcon.svg" width={15} height={15} />
        </div> */}
        <p className={styles.objectiveTextAttempt}>Attempt:</p>{" "}
        <span className={styles.objectiveSpan}> {attempts} </span>
      </div>
    </div>
  );
}

export default ObjectiveCardSummary;
