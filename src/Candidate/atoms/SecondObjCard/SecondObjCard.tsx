import Image from "next/image";
// import { useEffect, useState } from "react";
import Router from "next/router";
// import emojiLock from "public/icons/emojiLock.svg";

import ObjectiveCardSummary from "../ObjectiveCardSummary";
import Button from "../Buttons";
import { SecondObjCardProps } from "./SecondObjCard.types";

import styles from "./SecondObjCard.module.css";

function SecondObjCard(props: SecondObjCardProps) {
  const {
    title,
    timeForQuiz,
    status,
    score,
    attempt,
    clickObjectiveCallBack,
    blinkState2,
    objectiveId,
    objectives,
    isMobile,
    buttonIndex,
    courseStarted,
  } = props;

  console.log("//////////", isMobile, blinkState2, "...", status);
  // const [borderSwitch, setBorderSwitch] = useState("border-[#C2C2C2]");

  // useEffect(() => {
  //   if (status === "IN PROGRESS" && blinkState2 === true) {
  //     setBorderSwitch("border-[#FF0000] border-solid animate-pulse");
  //   } else {
  //     setBorderSwitch("border-[#C2C2C2]");
  //   }
  // }, [blinkState2]);

  return (
    <div
      className={`${styles.secondObjCardFrame} ${
        status === "IN PROGRESS" && blinkState2 === true
          ? styles.blinkBorder
          : styles.normalBorder
      } `}
    >
      <div className="space-y-2">
        <div className={styles.secondObjCardDiv}>
          <Image src="/icons/img.svg" width={14} height={14} alt="card" />{" "}
          <span className="text-[#555555] font-medium text-lg phone:text-xs ">
            {title}{" "}
          </span>
        </div>
        <div className=" phone:ml-0">
          <ObjectiveCardSummary
            score={Number(score)}
            attempts={Number(attempt)}
            hasQuiz={objectives.module_quiz[0].duration !== ""}
          />{" "}
        </div>
      </div>
      <div className="phone:w-full  phone:h-10  flex items-center phone:mt-4 ">
        <div className="flex  gap-2 items-center mr-2 phone:w-0 phone:h-0">
          {" "}
          <div className=" flex phone:hidden">
            {" "}
            <Image
              src="/icons/clock.svg"
              width={21}
              height={21}
              alt="clock"
            />{" "}
          </div>
          <span className="text-[#555555] font-medium text-lg phone:text-xs phone:hidden ">
            {timeForQuiz}{" "}
          </span>{" "}
        </div>
        <div className="bg-[#7B7B7B] w-0.5 h-6 phone:w-0 phone:hidden " />

        {status === "COMPLETED" ? (
          <div className="flex gap-2  phone:h-full  phone:w-full phone:mb-4  ">
            <div className="phone:w-1/2 ">
              <Button
                variant="completeInactive"
                width="full"
                // onClick={() => {
                //   clickObjectiveCallBack(status, objectiveId, objectives);
                // }}
              >
                <p className="px-4 ">Completed</p>
              </Button>
            </div>
            <div className="phone:w-1/2 phone:h-full ">
              <div
                className="phone:w-full h-10 px-4 bg-red500 flex items-center  text-white rounded-md"
                tabIndex={0}
                role="button"
                onKeyDown={() => {}}
                id={`module-with-taskbutton${buttonIndex}`}
                onClick={() => {
                  localStorage.setItem(
                    "content-detail",
                    `true,${objectives.id}`
                  );

                  Router.push(
                    {
                      pathname: "/candidate/learning-revision-page",
                      query: {
                        taskId: "",
                      },
                    },
                    "/candidate/learninig-revision-page"
                  );
                }}
              >
                <input
                  type="hidden"
                  value="Watch Video"
                  id={`statusinnerCheckValue${buttonIndex}`}
                />
                <span className="phone:text-sm ">Watch Video</span>
                <img
                  src="/icons/right.svg"
                  className="w-4 h-4 ml-2  "
                  alt="arrow"
                />
              </div>
            </div>
          </div>
        ) : status === "IN PROGRESS" ? (
          <Button
            variant="inprogress"
            onClick={() => {
              clickObjectiveCallBack(status, objectiveId, objectives);
            }}
            id={`module-with-taskbutton${buttonIndex}`}
          >
            {" "}
            In progress{" "}
            <input
              type="hidden"
              value="In progress"
              id={`statusinnerCheckValue${buttonIndex}`}
            />
          </Button>
        ) : status === "NOT STARTED" ? (
          <Button
            variant="start"
            // image={emojiLock}
            onClick={() => {
              clickObjectiveCallBack(status, objectiveId, objectives);
            }}
            id={`module-with-taskbutton${buttonIndex}`}
          >
            {" "}
            Start{" "}
            <input
              type="hidden"
              value="Start"
              id={`statusinnerCheckValue${buttonIndex}`}
            />
            {buttonIndex === 0 && courseStarted < 1 ? (
              ""
            ) : (
              <Image
                src={"/icons/emojiLock.svg"}
                width={13}
                height={13}
                alt="lock"
              />
            )}
          </Button>
        ) : status === "retry" ? (
          <Button
            variant="retry"
            onClick={() => {
              clickObjectiveCallBack(status, objectiveId, objectives);
            }}
            id={`module-with-taskbutton${buttonIndex}`}
          >
            {" "}
            Retry{" "}
            <input
              type="hidden"
              value="Retry"
              id={`statusinnerCheckValue${buttonIndex}`}
            />
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export default SecondObjCard;
