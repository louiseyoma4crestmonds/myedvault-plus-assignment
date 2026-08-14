import Router from "next/router";
import styles from "./LearningJourneyObjectiveNavBar.module.css";

type LearningJourneyObjectiveNavBArProp = {
  navColorSet: string[];
  navClick: (arg: number) => void;
  pageIndex: number;
  checkFields: (arg: number) => boolean | undefined;
  resetErrorState: () => void;
  taskIsWithModule: boolean;
};

function LearningJourneyObjectiveNavBar(
  props: LearningJourneyObjectiveNavBArProp
): JSX.Element {
  const {
    navColorSet,
    navClick,
    pageIndex,
    checkFields,
    resetErrorState,
    taskIsWithModule,
  } = props;

  console.log(resetErrorState);

  return (
    <div className={styles.frame}>
      <div className="flex justify-between items-center invisible w-0 h-0 phone:visible phone:w-full phone:h-full">
        <span className="text-violet-700 text-base font-bold">
          {pageIndex === 0
            ? "Add Module Details"
            : pageIndex === 1
            ? "Add Content"
            : ""}
        </span>
        <span className="text-neutral-800 text-base font-normal">
          {pageIndex + 1}/2
        </span>
      </div>

      <span
        className={`${styles.optionFrame} text-${navColorSet[0]} `}
        tabIndex={0}
        role="button"
        onKeyDown={() => {}}
        onClick={() => {
          navClick(0);
          Router.push(
            {
              pathname:
                "/admin-portal/course-library/course/course-modules/create-module",
            },
            "/admin-portal/course-library/course/course-modules/create-module"
          );
        }}
      >
        <div className={`${styles.numberCycle} border-${navColorSet[0]}`}>
          1
        </div>
        <span className={styles.labelStyle}>Add Module Details</span>
        <img
          src="/icons/chevron-double-right.svg"
          alt="double right"
          className={styles.arrowMargin}
        />
      </span>

      <span
        className={`${styles.optionFrame} text-${navColorSet[1]} ${navColorSet[1]}`}
        tabIndex={0}
        role="button"
        onKeyDown={() => {}}
        id="switch-4-module-with-task"
        onClick={() => {
          if (checkFields(0)) {
            if (taskIsWithModule) {
              Router.push(
                {
                  pathname:
                    "/admin-portal/course-library/course/course-modules/create-module-with-task",
                },
                "/admin-portal/course-library/course/course-modules/create-module-with-task"
              );
            } else {
              Router.push(
                {
                  pathname:
                    "/admin-portal/course-library/course/course-modules/create-content",
                },
                "/admin-portal/course-library/course/course-modules/create-content"
              );
            }
          }
        }}
      >
        <div className={`${styles.numberCycle} border-${navColorSet[1]}`}>
          2
        </div>
        <span className={styles.labelStyle}>
          {taskIsWithModule ? "Add Task & Content" : "Add Contents"}
        </span>
      </span>
    </div>
  );
}

export default LearningJourneyObjectiveNavBar;
