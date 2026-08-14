import router from "next/router";
import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "src/Candidate/atoms/Button";
import Backdrop from "@/admin/molecules/Backdrop";
import styles from "./ModuleAndTaskSummary.module.css";

type Variant = "pass" | "fail";

type ModuleAndTaskSummaryProps = {
  quizScore: number;
  courseScore: number;
  totalQuestion: number;
  correctQuestion: number;
  failedQuestion: number;
  title: string;
  TestStaus: Variant;
  isLastModule: boolean;
  isLastTask: boolean;
  setShowQuestionReview: (arg: boolean) => void;
};

function ModuleAndTaskSummary(props: ModuleAndTaskSummaryProps): JSX.Element {
  const {
    quizScore,
    courseScore,
    totalQuestion,
    correctQuestion,
    failedQuestion,
    title,
    TestStaus,
    isLastModule,
    isLastTask,
    setShowQuestionReview,
  } = props;

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);

    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  const nextAction = () => {
    if (isLastModule && isLastTask && TestStaus === "pass") {
      router.push(
        "/candidate/course-library/my-courses/learners-page/course-completed"
      );
    } else {
      router.push("/candidate/course-library/my-courses/learners-page");
    }
  };

  return (
    <Backdrop>
      <div className={styles.outterFrame}>
        <div
          className={` ${Number(failedQuestion) > 0 ? " h-[630px]" : ""} ${
            styles.frame
          }`}
        >
          <div
            className={`${Number(failedQuestion) > 0 ? "h-full" : ""} ${
              styles.leftPane
            }`}
          >
            {isMobile && (
              <div
                className="w-full flex justify-end phone:mb-4"
                onClick={() => {
                  nextAction();
                }}
                tabIndex={0}
                role="button"
                onKeyDown={() => {}}
              >
                <Image
                  src="/icons/close-circle.svg"
                  width={24}
                  height={24}
                  alt="close btn"
                />
              </div>
            )}

            <div className="w-full text-[30px] text-[#262626] text-center font-bold">
              {TestStaus === "pass" ? "Congratulations" : "Sorry"}
            </div>
            {/* <Image
              src={`${
                TestStaus === "pass" ? "/icons/Congratulations.png" : ""
              }`}
              width={isMobile ? 183 : 274}
              height={isMobile ? 32 : 45}
              alt=""
            /> */}
            <div className={`${styles.passedText} text-center`}>
              {TestStaus === "pass"
                ? "You passed the quiz"
                : "You failed the quiz"}
            </div>
            <Image
              src={`${
                TestStaus === "pass"
                  ? "/icons/courseLibraryIcons/QuizIcon/congratImage2.svg"
                  : "/icons/courseLibraryIcons/QuizIcon/sorryBadge.svg"
              }`}
              width={isMobile ? 109 : 320}
              height={isMobile ? 127 : 320}
              alt="badge"
            />
          </div>
          <div className={styles.rightPane}>
            {!isMobile && (
              <div className="w-full flex justify-end  ">
                <span
                  className="cursor-pointer"
                  onClick={() => {
                    nextAction();
                  }}
                  tabIndex={0}
                  role="button"
                  onKeyDown={() => {}}
                >
                  <Image
                    src="/icons/close-circle.svg"
                    width={24}
                    height={24}
                    alt="close btn"
                  />
                </span>
              </div>
            )}
            <div className="text-[16px] text-[#7B7B7B] mt-[8px] phone:text-[12px]">
              Quiz Summary
            </div>
            <div className="text-[22px] font-bold text-[#555555] phone:text-[18px]">
              {title}
            </div>

            <div className={styles.mainScoreArea}>
              <div className={styles.mainScoreBox}>
                <div className={styles.scoreText}>{quizScore}</div>
                <div className={styles.scoreSubText}>Quiz score</div>
              </div>
              <div className={styles.divider} />
              <div className={styles.mainScoreBox}>
                <div className={styles.scoreText}>{courseScore}</div>
                <div className={styles.scoreSubText}>Course score</div>
              </div>
            </div>

            <div className={styles.summaryArea}>
              <div className={styles.firstBox}>
                <div className="text-[#4856DD] text-center phone:text-[12px]">
                  Total Question
                </div>
                <div className="text-[#4856DD] text-[20px] font-medium text-center">
                  {totalQuestion}
                </div>
              </div>
              <div className={styles.firstBox}>
                <div className="text-[#05AA4B] text-center phone:text-[12px]">
                  Correct
                </div>
                <div className="text-[#05AA4B] text-[20px] font-medium text-center">
                  {correctQuestion}
                </div>
              </div>
              <div className={styles.secondBox}>
                <div className="text-[#FF2728] text-center phone:text-[12px]">
                  Failed
                </div>
                <div className="text-[#FF2728] text-[20px] font-medium text-center">
                  {failedQuestion}
                </div>
              </div>
            </div>

            <div className="w-full h-[1px] border-b-[#E5E5E5] border-[1px] mt-8" />

            <div
              className={`${
                Number(failedQuestion) > 0 ? styles.message : "w-full h-20"
              }`}
            >
              {Number(failedQuestion) > 0 && (
                <div className="text-[16px] text-[#262626]">
                  {TestStaus === "pass"
                    ? `Congratulations again! You missed ${failedQuestion} question. Would you like to review them before moving on?`
                    : `You missed some questions, but this is an opportunity to learn and improve. We’ve prepared a performance Feedback for you. `}
                </div>
              )}
              <div className="text-[16px] text-[#FF2728] underline">
                {Number(failedQuestion) > 0 && (
                  <span
                    className="cursor-pointer"
                    onClick={() => {
                      setShowQuestionReview(true);
                    }}
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {}}
                  >
                    View missed Question
                  </span>
                )}
              </div>
            </div>
            <div className={styles.bottonArea}>
              {TestStaus === "pass" ? (
                <Button
                  variant="quizPrimaryBlue500"
                  width="full"
                  onClick={() => {
                    nextAction();
                  }}
                >
                  <p className="w-full">
                    {" "}
                    {isLastModule && isLastTask
                      ? "Continue"
                      : localStorage.getItem(
                          "candidate-current-isModuleOnly"
                        ) === "true"
                      ? "Next Module"
                      : "Next Task"}
                  </p>
                </Button>
              ) : (
                <Button
                  variant="primaryRed500"
                  width="full"
                  onClick={() => {
                    router.push(
                      "/candidate/course-library/my-courses/learners-page"
                    );
                  }}
                >
                  <p className="w-full"> Retry</p>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default ModuleAndTaskSummary;
