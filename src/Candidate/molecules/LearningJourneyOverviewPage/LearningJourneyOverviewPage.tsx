import styles from "./LearningJourneyOverviewPage.module.css";

type LearningJourneyOverviewPageProp = {
  courseDescription: string;
};

function LearningJourneyOverviewPage(
  props: LearningJourneyOverviewPageProp
): JSX.Element {
  const { courseDescription } = props;

  // console.log("testing description.....", courseDescription);

  return (
    <div className={styles.frame}>
      <div className={styles.bodyContent}>
        {<div dangerouslySetInnerHTML={{ __html: courseDescription }} />}
      </div>
    </div>
  );
}

export default LearningJourneyOverviewPage;
