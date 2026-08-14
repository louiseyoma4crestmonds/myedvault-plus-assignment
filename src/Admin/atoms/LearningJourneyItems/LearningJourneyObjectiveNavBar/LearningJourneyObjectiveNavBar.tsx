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
        // className={`${styles.optionFrame} text-${
        //   navColorSet[0].split(" ")[0]
        // } ${navColorSet[0].split(" ")[3]}`}
        className={`${styles.optionFrame} text-${navColorSet[0]} `}
        tabIndex={0}
        role="button"
        onKeyDown={() => {}}
        onClick={() => {
          navClick(0);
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
        className={`${styles.optionFrame} text-${
          //   navColorSet[1].split(" ")[0]
          // } ${navColorSet[1].split(" ")[3]}`}
          navColorSet[1]
        } ${navColorSet[1]}`}
        tabIndex={0}
        role="button"
        onKeyDown={() => {}}
        onClick={() => {
          if (checkFields(0)) {
            navClick(1);
            resetErrorState();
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
