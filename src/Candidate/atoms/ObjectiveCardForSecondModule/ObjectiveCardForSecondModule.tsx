import Image from "next/image";
import styles from "./ObjectiveCardForSecondModule.module.css";

type ObjCardSecondModuleProps = {
  score: string;
};

function ObjectiveCardForSecondModule(props: ObjCardSecondModuleProps) {
  const { score } = props;
  return (
    <div className={styles.objectiveCardFrame}>
      {/* <div className={styles.objectiveCardFirstDiv}>
        {" "}
        <div className="flex mt-0.5">
          {" "}
          <Image src="/icons/crestcoin.svg" width={15} height={15} />{" "}
        </div>
        <p className={styles.objectiveTextCoin}>Crestcoin:</p>
        <span className={styles.objectiveCardSpan}> {coins} </span>
      </div> */}

      <div className={styles.objectiveCardFirstDiv}>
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
        <span className={styles.objectiveCardSpan}> {score} </span>
      </div>
    </div>
  );
}

export default ObjectiveCardForSecondModule;
