import { useEffect, useState } from "react";

import styles from "./CourseProgressBar.module.css";

type PositionVariant = "side" | "under";

type ProgressBarType = {
  completedCourse: number;
  courseLength: number;
  percentagePosition: PositionVariant;
};

function CourseProgressBar(props: ProgressBarType): JSX.Element {
  const { completedCourse, courseLength, percentagePosition } = props;

  // const multiplier = Math.pow(10, 1 || 0);
  const multiplier = 10;
  const percentage1 =
    courseLength === 0
      ? "0"
      : Math.round((completedCourse / courseLength) * 100 * multiplier) /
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
        Math.round((completedCourse / courseLength) * 100 * multiplier) /
        multiplier
      }%`,
    }));
  }, [completedCourse, courseLength]);

  return (
    <div
      className={`${styles.progressBarFrame} ${
        percentagePosition === "under" ? "flex flex-col" : styles.sideDisplay
      }`}
    >
      <div className={styles.progressRightPane}>
        <div className={styles.progressInnerFrame}>
          <div style={progressBar} />
        </div>
      </div>

      <div
        className={`${styles.percentageValue} ${
          percentagePosition === "under"
            ? "w-full h-[21px]"
            : " h-4 flex items-center"
        }`}
      >
        <div className={`${percentagePosition === "under" ? "mt-2" : ""}`}>
          {percentagePosition === "under" && "Progress: "}
          {percentage1 + "%"}{" "}
          {percentagePosition === "under" ? "Completed" : ""}
        </div>
      </div>
    </div>
  );
}
export default CourseProgressBar;
