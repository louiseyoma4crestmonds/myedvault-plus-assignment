import Image from "next/image";
import Router from "next/router";
import Link from "next/link";
import Button from "src/Candidate/atoms/Button";
import { LearningIntroType } from "./LearningIntro.types";
import styles from "./LearningIntro.module.css";

function LearningIntro(props: LearningIntroType): JSX.Element {
  const {
    title,
    currentScore,
    id,
    learningObjectId,
    journey,
    getLearningQuiz,
    quizTitle,
    showRetry,
    setShowRetry,
  } = props;

  const displayDashBoard = () => {
    Router.push(
      {
        pathname: "/candidate/learningJourney",
        query: {
          showRetry,
        },
      },
      "/candidate/learningJourney"
    );
  };

  const pageToDisplay = (contentType2: string) => {
    getLearningQuiz();
    if (contentType2 === "VIDEO" || contentType2 === "DOCUMENT") {
      Router.push(
        {
          pathname: "/candidate/learning-page",
          //  pathname: hasQuiz?"/candidate/learning-page":"/candidate/learning-revision-page",
          query: {
            learning_objective: learningObjectId,
            title,
            currentScore,
            id,
            learningObjectId,
            journey,
            quizTitle,
          },
        },
        "/candidate/learning-page"
      );
    } else {
      Router.push({
        pathname: "learning?quiz=start",
        query: { learning_objective: learningObjectId },
      });
    }
  };

  return (
    <div className={styles.frame}>
      <div className={styles.closeButtonArea}>
        <Image
          src="/icons/closeButtonNote.svg"
          width={30}
          height={30}
          className="cursor-pointer"
          onClick={displayDashBoard}
          alt="closeBtn"
        />
      </div>
      <div className={styles.middlePane}>
        <div className={styles.leftPane}>
          <div className={styles.textSize1}>Time to Learn!</div>
          <div className="w-full flex justify-center mt-6 phone:mt-2 phone:flex phone:justify-center">
            <img
              src="/icons/quizIntro.png"
              alt="Learning Into picture2"
              className="w-52 h-48 phone:w-44 phone:h-40"
            />
          </div>
        </div>
        <div className={styles.rightPane}>
          <div className={styles.innerFrame}>
            <div className={styles.textSize2}>{title}</div>
            <div className="mt-8 text-red500 text-md phone:mt-6">
              Instruction
            </div>
            <div className="flex flex-row mt-4 items-center">
              <span>
                <Image
                  src="/icons/bulletTick.svg"
                  alt="bulletTick"
                  width={20}
                  height={20}
                />
              </span>
              <span className={styles.textStyle3}>Watch the Video</span>
            </div>
            <div className="flex flex-row mt-1 items-center">
              <span>
                <Image
                  src="/icons/bulletTick.svg"
                  alt="bulletTick"
                  width={20}
                  height={20}
                />
              </span>
              <span className={styles.textStyle3}>
                Make sure you take notes
              </span>
            </div>
            <div className="flex flex-row mt-1 items-center">
              <span>
                <Image
                  src="/icons/bulletTick.svg"
                  alt="bulletTick"
                  width={20}
                  height={20}
                />
              </span>
              <span className={styles.textStyle3}>
                Attempt all questions in the speed test
              </span>
            </div>

            <div className="text-crest-white font-medium text-xl mt-6">
              <div>Score: {currentScore}</div>

              <div className="flex flex-row ">
                <div className="w-full flex justify-center flex-col mt-4 phone:invisible phone:w-0 phone:h-0">
                  <Button
                    variant="primaryOrange500"
                    width="full"
                    onClick={() => {
                      pageToDisplay("VIDEO");
                    }}
                    id="go-to-lesson-button"
                  >
                    <span className="w-full text-center">Go to Lesson</span>
                  </Button>
                  <div className="w-full mt-4 flex justify-center">
                    <Link href="/candidate/learningJourney">
                      <a>View My Courses</a>
                    </Link>
                  </div>
                </div>
                <div className="invisible w-0 h-0 mt-4 phone:flex phone:flex-col phone:visible phone:w-full phone:h-auto">
                  <Button
                    variant="primaryOrange500"
                    width="full"
                    onClick={() => {
                      setShowRetry(false);
                      pageToDisplay("VIDEO");
                    }}
                    id="go-to-lesson-button"
                  >
                    <p className="w-full"> Go to Lessson </p>
                  </Button>
                  <div className="w-full mt-4 flex justify-center">
                    <Link href="/candidate/learningJourney">
                      <a>View My Courses</a>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearningIntro;
