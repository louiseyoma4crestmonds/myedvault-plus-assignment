import ProgressBarHorizontal from "src/Candidate/atoms/ProgressBarHorizontal";
import styles from "./LearningJourneyExtraquizPage.module.css";

function LearningJourneyExtraquizPage(): JSX.Element {
  return (
    <div className={styles.frame}>
      <ProgressBarHorizontal completedObjective={3} objectiveLegth={9} />
      <div className={styles.bodyContent}>FIRST Extra quizzes</div>
    </div>
  );
}

export default LearningJourneyExtraquizPage;
