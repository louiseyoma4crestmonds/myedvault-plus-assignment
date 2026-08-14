import Router from "next/router";
import styles from "./LearningJourneyNavBar.module.css";

type LearningJourneyNavBArProp = {
  navColorSet: string[];
  navClick: (arg: number) => void;
  hasChildren: boolean;
};

function LearningJourneyNavBar(props: LearningJourneyNavBArProp): JSX.Element {
  const { navColorSet, navClick, hasChildren } = props;

  return (
    <div
      className={`${styles.frame}  
      `}
    >
      <div
        className={`${styles.optionFrame} ${navColorSet[0].split(" ")[0]}`}
        tabIndex={0}
        role="button"
        onKeyDown={() => {}}
        onClick={() => {
          navClick(0);
          Router.push(
            {
              pathname:
                "/admin-portal/course-library/course/course-modules/module-update",
            },
            "/admin-portal/course-library/course/course-modules/module-update"
          );
        }}
      >
        <div className={styles.topPadding} />
        <div
          className={`${styles.textContainer} ${navColorSet[0].split(" ")[1]} ${
            navColorSet[0].split(" ")[2]
          }`}
        >
          Module Details
        </div>
      </div>

      <div
        className={`${styles.optionFrame} justify-center   ${
          navColorSet[1].split(" ")[0]
        }`}
        tabIndex={0}
        role="button"
        onKeyDown={() => {}}
        onClick={() => {
          navClick(1);
          Router.push(
            {
              pathname:
                "/admin-portal/course-library/course/course-modules/module-update/module-content",
            },
            "/admin-portal/course-library/course/course-modules/module-update/module-content"
          );
        }}
        id="switch-to-content"
      >
        <div className={styles.topPadding} />
        <div
          className={`${styles.textContainer} ${navColorSet[1].split(" ")[1]} ${
            navColorSet[1].split(" ")[2]
          }`}
        >
          {hasChildren ? "Task & Content" : "Content"}
        </div>
      </div>
    </div>
  );
}

export default LearningJourneyNavBar;
