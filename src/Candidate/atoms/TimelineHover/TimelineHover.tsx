import { TimelineHoverProps } from "./TimelineHover.types";
import styles from "./TimelineHover.module.css";

function TimelineHover(props: TimelineHoverProps) {
  const { title, date, time, link } = props;
  return (
    <div className={styles.timelineHoverContainer}>
      <div className={styles.timelineHoverTitle}> {title} </div>
      <div className={styles.timelineHoverDate}>Date: {date} </div>
      <div className={styles.timelineHoverDate}>Time: {time} </div>
      <div className={styles.timelineHoverLinkTextContainer}>
        <p className={styles.timelineHoverLinkText}>Link here:</p>
        <div className={styles.timelineHoverLink}> {link} </div>
      </div>
    </div>
  );
}

export default TimelineHover;
