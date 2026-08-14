import { LearningJourneyNavContentProps } from "./LearningJourneyNavContent.types";
import styles from "./LearningJourneyNavContent.module.css";

function LearningJourneyNavContent(props: LearningJourneyNavContentProps) {
  const { id, activeTab, children } = props;
  return (
    <div>
      {activeTab === id ? (
        <div className={styles.learningJourneyNavContentContainer}>
          {" "}
          {children}{" "}
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default LearningJourneyNavContent;
