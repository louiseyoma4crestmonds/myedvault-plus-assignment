import { useState } from "react";
import TaskCard from "../TaskCard";
import styles from "./ModuleCard.module.css";

type ModuleCardProps = {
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
};

function ModuleCard(props: ModuleCardProps): JSX.Element {
  const {
    serialNumber,
    module,
    activate,
    loadAndPlayNewTask,
    blinkState,
    setBlinkState,
  } = props;

  console.log("MODULEEEEEEEEEEEE", activate);

  const [isOpen, setIsOpen] = useState(true);
  return (
    <div
      className={`${styles.frame} ${styles.normalBorder} `}
      // className={`${styles.frame}
      // ${
      //   module.progress_status === "IN PROGRESS" && blinkState === true
      //     ? styles.blinkBorder
      //     : styles.normalBorder
      // }
      //  `}

      tabIndex={0}
      role="button"
      onKeyDown={() => {}}
    >
      <div className={styles.detailFrame}>
        <div className={styles.titleArea}>
          <div>
            <span>{serialNumber}.</span>
            <span className="ml-2">{module.title}</span>
          </div>
          <span className="flex gap-x-4 items-center phone:gap-x-2 phone:mr-2">
            <img
              src={`/icons/courseLibraryIcons/moduleAndTaskIcons/${
                module.progress_status === "NOT STARTED"
                  ? "taskLock2.svg"
                  : module.progress_status === "COMPLETED"
                  ? "completedIcon.svg"
                  : "Spinner.svg"
              }`}
              // "/icons/courseLibraryIcons/moduleAndTaskIcons/taskLock.svg"
              width={24}
              height={24}
              alt="module and task"
            />
            <span
              onClick={() => {
                setIsOpen(!isOpen);
              }}
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
            >
              <img
                src="/icons/courseLibraryIcons/moduleAndTaskIcons/moduleDropDown.svg"
                width={24}
                height={24}
                alt="module drop down"
                className={`${
                  isOpen ? "rotate-180" : ""
                } transition duration-500 ease-in-out`}
              />
            </span>
          </span>
        </div>

        {!isOpen && (
          <div className={styles.taskDetails}>
            <div className={styles.middleArea}>
              <span className={styles.flexItems}>
                <img
                  src="/icons/courseLibraryIcons/moduleAndTaskIcons/task-square.svg"
                  width={16}
                  height={16}
                  alt=""
                />
                <span>{module.module_task?.length} Tasks</span>
              </span>
              <span className={styles.flexItems}>
                <img
                  src="/icons/courseLibraryIcons/moduleAndTaskIcons/clock.svg"
                  width={16}
                  height={16}
                  alt=""
                />
                <span>{module.duration} </span>
              </span>
              <span className={styles.flexItems}>
                <img
                  src="/icons/courseLibraryIcons/moduleAndTaskIcons/message-question.svg"
                  width={16}
                  height={16}
                  alt=""
                />
                <span>
                  {module.total_quiz} Quiz
                  {Number(module.total_quiz) > 1 && "es"}
                </span>
              </span>
            </div>
            {Number(module.total_quiz) > 0 && (
              <div className={styles.bottomArea}>
                <span className={styles.flexItems}>
                  <img
                    src="/icons/courseLibraryIcons/moduleAndTaskIcons/SCORES.svg"
                    width={16}
                    height={16}
                    alt=""
                  />
                  <span className="text-[#7B7B7B] text-[16px] font-semibold">
                    Score:
                  </span>
                  <span className="text-[#FF352D] text-[16px] font-semibold">
                    {module.score}
                  </span>
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {isOpen && (
        <div className={styles.taskArea}>
          {module.module_task.length > 0
            ? module.module_task.map((task: any, index: number) => (
                <TaskCard
                  variant="subtask"
                  status={task.progress_status}
                  serialNumber={index + 1}
                  module={task}
                  activate
                  loadAndPlayNewTask={loadAndPlayNewTask}
                  blinkState={blinkState}
                  mainModuleId={module.module_id}
                  setBlinkState={setBlinkState}
                  quizDuration={task.quiz_duration}
                />
              ))
            : null}
        </div>
      )}
    </div>
  );
}

export default ModuleCard;
