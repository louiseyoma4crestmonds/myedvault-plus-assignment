import { useEffect, useState } from "react";
import { ProgressBarType } from "src/services/dataTypeDefinition.type";
import styles from "./ProgressBarHorizontal.module.css";

function ProgressBarHorizontal(props: ProgressBarType): JSX.Element {
  const { completedObjective, objectiveLegth } = props;

  console.log(
    "COMPLETED>>>>",
    completedObjective,
    "TOTAL LENGTH>>>",
    objectiveLegth
  );

  // const multiplier = Math.pow(10, 1 || 0);
  const multiplier = 10;
  const percentage1 =
    objectiveLegth === 0
      ? "0"
      : Math.round((completedObjective / objectiveLegth) * 100 * multiplier) /
        multiplier;

  const [progressBar, setProgressBar] = useState({
    width: "0%",
    height: "100%",
    borderRadius: "10px",
    backgroundColor: "rgb(10, 158, 10)",
  });

  useEffect(() => {
    setProgressBar((prevProgress) => ({
      ...prevProgress,
      width: `${
        Math.round((completedObjective / objectiveLegth) * 100 * multiplier) /
        multiplier
      }%`,
    }));
  }, [completedObjective, objectiveLegth]);

  return (
    <div className={styles.progressBarFrame}>
      <div className={styles.prgressLeftPane}>
        You have completed <strong>{completedObjective}</strong> out of{" "}
        <strong>{objectiveLegth}</strong> Modules
      </div>
      <div className={styles.prgressRightPane}>
        <div className={styles.progressInnerFrame}>
          <div style={progressBar} />
        </div>
        <div className="w-[20%]">
          <div className="ml-[5%] font-medium">{percentage1 + "%"}</div>
        </div>
      </div>
    </div>
  );
}
export default ProgressBarHorizontal;
