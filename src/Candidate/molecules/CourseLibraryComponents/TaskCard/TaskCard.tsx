import { useEffect, useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { addCourseDurations } from "src/pages/api/user";
import styles from "./TaskCard.module.css";

type TaskVariant = "task" | "subtask";

// type StatusVariant = "notStarted" | "inProgress" | "completed";
type StatusVariant = "NOT STARTED" | "IN PROGRESS" | "COMPLETED";
type TaskCardProps = {
  variant: TaskVariant;
  status: StatusVariant;
  serialNumber: number;
  module: any;
  activate: boolean;
  loadAndPlayNewTask: (
    arg1: number,
    arg2: boolean,
    arg3: string,
    arg4: number
  ) => void;
  blinkState: boolean;
  setBlinkState: (arg: boolean) => void;
  mainModuleId: number;
  quizDuration: string;
};

function TaskCard(props: TaskCardProps): JSX.Element {
  const {
    variant,
    status,
    serialNumber,
    module,
    activate,
    loadAndPlayNewTask,
    blinkState,
    setBlinkState,
    mainModuleId,
    quizDuration,
  } = props;

  console.log("MMMMMMMMMMMM", activate, module);
  //  ${variant === "task" ? "" : styles.addBackground}

  useEffect(() => {
    if (blinkState === true) {
      setTimeout(() => {
        setBlinkState(false);
      }, 5000);
    }
  }, [blinkState]);

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    setBlinkState(false);
  });

  return (
    <div
      id={`${
        module.progress_status === "IN PROGRESS" ? "taskInProgressScroll" : ""
      }`}
      className={`${styles.frame} 
       ${
         module.progress_status === "IN PROGRESS" ? styles.addBackground : ""
       }     
      ${
        status !== "COMPLETED" && !module.has_quiz
          ? " hidden h-auto"
          : "h-[151px]"
      }
     
      ${
        module.progress_status === "IN PROGRESS" && blinkState === true
          ? styles.blinkBorder
          : styles.normalBorder
      }  `}
      onClick={() => {
        loadAndPlayNewTask(
          module.task_id,
          variant === "task",
          module.progress_status,
          mainModuleId
        );

        // if(activate){
        //   Router.push("/candidate/course-library/my-courses/learners-page");
        // }
      }}
      role="button"
      onKeyDown={() => {}}
      tabIndex={0}
      ref={outerFrame}
    >
      <div className={styles.titleArea}>
        <div>
          <span>{serialNumber}.</span>
          <span className="ml-2">{module.title}</span>
        </div>
        <span>
          {status === "IN PROGRESS" && (
            <CircularProgressbar
              value={20}
              text={``}
              strokeWidth={15}
              className="w-6 h-6 "
              styles={buildStyles({
                // Rotation of path and trail, in number of turns (0-1)
                rotation: 0,

                // Whether to use rounded or flat corners on the ends - can use 'butt' or 'round'
                strokeLinecap: "butt",

                // Text size
                textSize: "16px",

                pathTransitionDuration: 0.5,

                pathColor: `#EE4B2B`,
                textColor: "#f88",
                trailColor: "#d6d6d6",
                backgroundColor: "#3e98c7",
              })}
            />
          )}

          {status !== "IN PROGRESS" && (
            <img
              src={`/icons/courseLibraryIcons/moduleAndTaskIcons/${
                status === "NOT STARTED"
                  ? "taskLock2.svg"
                  : status === "COMPLETED"
                  ? "completedIcon.svg"
                  : ""

                // "Spinner.svg"
              }`}
              width={24}
              height={24}
              alt="module and task"
            />
          )}
        </span>
      </div>

      <div className={styles.middleArea}>
        <span className={styles.flexItems}>
          <img
            src={
              module.content_type.includes("video")
                ? "/icons/courseLibraryIcons/moduleAndTaskIcons/video-square-blue.svg"
                : `/icons/courseLibraryIcons/moduleAndTaskIcons/document-text.svg`
            }
            width={16}
            height={16}
            alt="coverimage"
          />
          <span>
            {module.content_type.includes("video")
              ? module.progress_status === "IN PROGRESS"
                ? "Watching"
                : "Watch"
              : "Read"}
          </span>
        </span>
        <span className={styles.flexItems}>
          <img
            src="/icons/courseLibraryIcons/moduleAndTaskIcons/clock.svg"
            width={16}
            height={16}
            alt="clock"
          />
          <span>
            {/* {module.has_quiz? addCourseDurations(module.duration,module.quiz_duration):module.duration} */}
            {module.has_quiz
              ? addCourseDurations(module.duration, quizDuration)
              : module.duration}
          </span>
        </span>
        <span className={styles.flexItems}>
          <img
            src="/icons/courseLibraryIcons/moduleAndTaskIcons/message-question.svg"
            width={16}
            height={16}
            alt="message question"
          />
          <span>
            {module.has_quiz ? module.total_quiz : "0"} Quiz
            {Number(module.total_quiz) > 1 && "es"}
          </span>
        </span>
      </div>
      <div
        className={` ${
          status === "COMPLETED" && !module.has_quiz
            ? styles.bottomAreaRight
            : styles.bottomArea
        } ${status !== "COMPLETED" && !module.has_quiz ? " hidden h-0" : ""}`}
      >
        {module.has_quiz && (
          <span className={styles.flexItems}>
            <img
              src="/icons/courseLibraryIcons/moduleAndTaskIcons/SCORES.svg"
              width={16}
              height={16}
              alt="score"
            />
            <span className="text-[#7B7B7B] text-[16px] font-semibold">
              Score:
            </span>
            <span className="text-[#FF352D] text-[16px] font-semibold">
              {module.score}
            </span>
          </span>
        )}

        {status === "COMPLETED" && (
          <div className={styles.completedButton}>
            <img
              // src="/icons/courseLibraryIcons/moduleAndTaskIcons/video-square-blue.svg"
              src={
                module.content_type.includes("video")
                  ? "/icons/courseLibraryIcons/moduleAndTaskIcons/video-square-blue.svg"
                  : `/icons/courseLibraryIcons/moduleAndTaskIcons/document-text.svg`
              }
              width={14}
              height={14}
              alt="coverimage"
            />

            <span>
              {module.content_type.includes("video")
                ? "Watch Video"
                : "Read Document"}
            </span>
            <img
              src="/icons/courseLibraryIcons/moduleAndTaskIcons/arrow-right-blue.svg"
              width={14}
              height={14}
              alt="arrow"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
