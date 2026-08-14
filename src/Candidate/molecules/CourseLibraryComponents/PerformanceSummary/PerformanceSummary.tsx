import Router from "next/router";
import { useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
import Image from "next/image";

import Backdrop from "@/admin/molecules/Backdrop";
import Button from "src/Candidate/atoms/Button";
import styles from "./PerformanceSummary.module.css";

type PerformanceSummaryProp = {
  setShowPerfromanceSummary: (arg: boolean) => void;
  isMobile: boolean;
  courseDuration: {
    hours: number;
    minutes: number;
    seconds: number;
  };
  averageScore: number;
};

function PerformanceSummary(props: PerformanceSummaryProp): JSX.Element {
  const { setShowPerfromanceSummary, isMobile, courseDuration, averageScore } =
    props;
  // const [isMobile, setIsMobile] = useState(false);
  // function handleWindowSizeChange() {
  //   setIsMobile(window.innerWidth <= 768);
  // }

  // useEffect(() => {
  //   setIsMobile(window.innerWidth <= 768);

  //   window.addEventListener("resize", handleWindowSizeChange);
  //   return () => {
  //     window.removeEventListener("resize", handleWindowSizeChange);
  //   };
  // }, []);

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    setShowPerfromanceSummary(false);
  });

  return (
    <Backdrop>
      <div className={styles.frame} ref={outerFrame}>
        <div className={styles.titleArea}>
          <div className="text-[24px] phone:text-[18px] font-bold text-[#555555]">
            Your Performance Summary
          </div>
          <span
            onClick={() => {
              setShowPerfromanceSummary(false);
            }}
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
            className="cursor-pointer"
          >
            <Image
              src="/icons/close-circle.svg"
              width={24}
              height={24}
              alt="close btn"
            />
          </span>
        </div>
        <div className="text-[#4856DD] text-[16px] phone:text-[14px] ">
          Here is the breakdown of your activity with this course.
        </div>

        <div className={styles.tableStyle}>
          <div className={styles.rowStyleHeader}>
            <div className={styles.headerStyle}>Metrics</div>
            <div className={styles.headerStyleRight}>Value</div>
          </div>
          {/* <div className={styles.rowStyle}>
            <div className={styles.itemBox}>Completion Rate</div>
            <div className={styles.itemBoxRightGreen}>100%</div>
          </div> */}
          <div className={styles.rowStyle}>
            <div className={styles.itemBox}>Average Score</div>
            <div className={styles.itemBoxRightGreen}>{averageScore}%</div>
          </div>
          {/* <div className={styles.rowStyle}>
            <div className={styles.itemBox}>Consistency Streak</div>
            <div className={styles.itemBoxRight}>7 days</div>
          </div> */}
          {/* <div className={styles.rowStyle}>
            <div className={styles.itemBox}>Estimated Time to Complete</div>
            <div className={styles.itemBoxRight}>7hrs 20mins</div>
          </div> */}
          <div className={styles.rowStyleBottom}>
            <div className={styles.itemBox}>Total Time Spent</div>
            <div className={styles.itemBoxRight}>
              {/* 12hrs 23mins */}
              {courseDuration.hours} Hours {courseDuration.minutes} Minutes
            </div>
          </div>
        </div>

        <div className="w-full h-[48px] flex justify-end gap-x-4 mt-4">
          <Button
            variant="secondaryBlackFrame"
            width={isMobile ? "full" : "auto"}
            onClick={() => {
              setShowPerfromanceSummary(false);
            }}
          >
            <span className="w-full text-[16px]">Cancel</span>
          </Button>
          <Button
            variant="quizPrimaryBlue500"
            width={isMobile ? "full" : "auto"}
            onClick={() => {
              Router.push("/candidate/course-library/my-courses/all-courses");
            }}
          >
            <span className="w-full text-[16px]">Continue</span>
          </Button>
        </div>
      </div>
    </Backdrop>
  );
}

export default PerformanceSummary;
