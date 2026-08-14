import Image from "next/image";
import Router from "next/router";

import Button from "src/Candidate/atoms/Button";
import StarEarned from "src/Candidate/atoms/StarEarned/StarEarned";
import { LearningIntroType } from "./LearningIntro.types";
import styles from "./LearningIntro.module.css";

function LearningIntro(props: LearningIntroType): JSX.Element {
  const {
    title,
    currentScore,
    crestEarned,
    star,
    id,
    learningObjectId,
    journey,
    contentType,
    nextContentType,
    nextTitle,
    contentState,
    contentBody,
    objectiveIndex,
    getLearningQuiz,
    quizTitle,
    showRetry,
    setShowRetry,
  } = props;

  const displayDashBoard = () => {
    Router.push(
      {
        pathname: "/learningJourney",
        query: {
          showRetry,
        },
      },
      "/learningJourney"
    );
  };

  const pageToDisplay = (contentType2: string) => {
    getLearningQuiz();
    if (contentType2 === "VIDEO" || contentType2 === "DOCUMENT") {
      Router.push(
        {
          pathname: "/learning-page",
          query: {
            learning_objective: learningObjectId,
            title,
            nextTitle,
            nextContentType,
            contentState,
            contentType,
            contentBody,
            currentScore,
            crestEarned,
            star,
            id,
            learningObjectId,
            journey,
            objectiveIndex,
            quizTitle,
          },
        },
        "/learning-page"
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
            <div className="mt-8 text-crest-red text-md phone:mt-6">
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
              <div>Crestcoins earned: {crestEarned}</div>
              <div className="flex flex-row items-center">
                Star: <StarEarned star={star} />
              </div>

              <div className="flex flex-row ">
                <div className="w-full flex justify-end mt-4 phone:invisible phone:w-0 phone:h-0">
                  <Button
                    variant="secondaryRed500"
                    onClick={() => {
                      pageToDisplay(contentType);
                    }}
                  >
                    <span className="w-full text-center">Go to Lesson</span>
                  </Button>
                </div>
                <div className="invisible w-0 h-0 mt-4 phone:visible phone:w-full phone:h-auto">
                  <Button
                    variant="secondaryPrimaryTwo500"
                    width="full"
                    onClick={() => {
                      setShowRetry(false);
                      pageToDisplay(contentType);
                    }}
                  >
                    <p className="w-full"> Go to Lessson </p>
                  </Button>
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
