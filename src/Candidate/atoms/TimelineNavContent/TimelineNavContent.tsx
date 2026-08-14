import { NavContent } from "./TimelineNavContent.types";
import styles from "./TimelineNavContent.module.css";

function TimelineNavContent(props: NavContent) {
  const { id, activeTab, children } = props;

  return (
    <div>
      {activeTab === id ? (
        <div className={styles.timelineNavContentContainer}> {children} </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default TimelineNavContent;
