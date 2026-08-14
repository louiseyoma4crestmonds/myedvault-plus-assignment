import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "src/Candidate/atoms/Button";
import Backdrop from "@/admin/molecules/Backdrop";
import styles from "./QuestionsReviewModal.module.css";

type QuestionsReviewModalProps = {
  title: string;
  setShowQuestionReview: (arg: boolean) => void;
  wrongAnswers: any;
};

function QuestionsReviewModal(props: QuestionsReviewModalProps): JSX.Element {
  const { title, setShowQuestionReview, wrongAnswers } = props;

  const transformedArray = Array.from(
    Object.entries(wrongAnswers),
    ([key, value]) => ({ key, value })
  );

  // console.log("Tttttttt",transformedArray)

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

  return (
    <Backdrop>
      <div className={styles.frame}>
        <div className={styles.titleArea}>
          <div className="text-[24px] phone:text-[18px] font-bold text-[#555555]">
            Review the Failed Question
          </div>
          <span
            className="cursor-pointer"
            onClick={() => {
              setShowQuestionReview(false);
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
        <div className="text-[#4856DD] text-[16px] phone:text-[14px] ">
          {/* Module/Task title: Scrum Events */}
          Title: {title}
        </div>

        <div className={styles.frame2}>
          {transformedArray.length > 0 &&
            transformedArray.map((questions: any) => (
              <div className={styles.failedQuestionFrame}>
                <Image
                  src="/icons/courseLibraryIcons/QuizIcon/x-question.svg"
                  width={16}
                  height={16}
                  alt="x question"
                />
                <div className="text-[16px] phone:text-[14px] font-medium text-[#262626]">
                  Q{Number(questions.key) + 1}: {questions.value}
                </div>
              </div>
            ))}
        </div>

        <div className="w-full h-[48px] flex justify-end gap-x-4 mt-4">
          <Button
            variant="secondaryBlackFrame"
            width={isMobile ? "full" : "auto"}
            onClick={() => {
              setShowQuestionReview(false);
            }}
          >
            <span className="w-full text-[16px]">Cancel</span>
          </Button>
          <Button
            variant="quizPrimaryBlue500"
            width={isMobile ? "full" : "auto"}
          >
            <span className="w-full text-[16px]">Continue</span>
          </Button>
        </div>
      </div>
    </Backdrop>
  );
}

export default QuestionsReviewModal;
