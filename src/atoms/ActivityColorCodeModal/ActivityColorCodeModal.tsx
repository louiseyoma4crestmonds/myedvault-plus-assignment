import styles from "./ActivityColorCodeModal.module.css";
import { ActivityColorCodeProps } from "./ActivityColorCodeModal.types";

function ActivityColorCodeModal(props: ActivityColorCodeProps) {
  const { content, open } = props;

  if (!open) return null;

  return (
    <div className={styles.activityColorOuterContainer}>
      <div className={styles.activityColorModalContainer}>
        <div className={styles.activityColorModalContent}>{content}</div>
      </div>
      <div className={styles.activityModalContainer} />
    </div>
  );
}

export default ActivityColorCodeModal;
