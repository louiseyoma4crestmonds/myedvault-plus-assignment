import Image from "next/image";

import styles from "./QuizIntro.module.css";

type QuizIntroProps = {
  isMobile: boolean;
  userName: string;
  courseTitle: string;
  moduleTitle: string;
  currentTask: any;
  numberOfQuestions: number;
  passMark: number;
};

function QuizIntro(props: QuizIntroProps): JSX.Element {
  const {
    isMobile,
    userName,
    courseTitle,
    moduleTitle,
    currentTask,
    numberOfQuestions,
    passMark,
  } = props;

  console.log("PPPPPPPPP", currentTask);

  return (
    <div className={styles.frame}>
      <div className={styles.leftPane}>
        {!isMobile && (
          <div className="text-[18px] text-[#262626]">Hey {userName}</div>
        )}
        {!isMobile && (
          <div className="text-[20px] font-bold text-[#262626] mt-2 mb-4">
            It&apos;s Quiz Time!
          </div>
        )}
        <img
          src="/icons/courseLibraryIcons/QuizIcon/quizIntro.svg"
          alt="quiz intro"
          width={isMobile ? 100 : 164}
          height={isMobile ? 100 : 164}
        />
      </div>
      <div className={styles.rightPane}>
        <div className="w-full phone:mt-[10px]">
          <div className="text-[#FC4409] phone:text-[14px] font-bold">
            Course: {courseTitle}
          </div>
          <div className="text-[#262626] text-[18px] font-bold">
            MODULE: {moduleTitle}
          </div>
          <div className="text-[#7B7B7B] font-medium">
            TASK:{" "}
            {localStorage.getItem("candidate-current-isModuleOnly") === "true"
              ? currentTask[0].module.title
              : currentTask[0].title}
          </div>
        </div>
        <div className={styles.itemList}>
          <div className="text-[#FC4409] text-[16px] font-bold mb-2">
            Instructions
          </div>
          <div className="w-full flex items-center gap-x-2">
            <Image
              src="/icons/BulletTickBlack.svg"
              alt="bullet tick"
              width={16}
              height={16}
            />
            <span className="text-[#7B7B7B] text-[14px]">
              Complete All Questions
            </span>
          </div>
          <div className="w-full flex items-center gap-x-2">
            <Image
              src="/icons/BulletTickBlack.svg"
              alt="bullet tick"
              width={16}
              height={16}
            />
            <span className="text-[#7B7B7B] text-[14px]">
              Your time is limited to{" "}
              {localStorage.getItem("candidate-current-isModuleOnly") === "true"
                ? currentTask[0].module.quiz_duration
                : currentTask[0].duration}
            </span>
          </div>
          <div className="w-full flex items-center gap-x-2">
            <Image
              src="/icons/BulletTickBlack.svg"
              alt="bullet tick"
              width={16}
              height={16}
            />
            <span className="text-[#7B7B7B] text-[14px]">
              {localStorage.getItem("candidate-current-isModuleOnly") === "true"
                ? numberOfQuestions
                : currentTask[0].number_of_question}{" "}
              Number of question
            </span>
          </div>
        </div>

        <div className="w-full flex items-center gap-x-2">
          <Image
            src="/icons/courseLibraryIcons/QuizIcon/info-circle.svg"
            alt="infor circle"
            width={20}
            height={20}
          />
          <span className="text-[#262626] text-[18px] font-medium">
            Score{" "}
            {localStorage.getItem("candidate-current-isModuleOnly") === "true"
              ? passMark
              : currentTask[0].pass_mark}{" "}
            and above to pass
          </span>
        </div>

        <div className="w-full" />
      </div>
    </div>
  );
}
export default QuizIntro;
