import { TimelineSearchResultProps } from "./TimelineSearchResult.types";
import styles from "./TimelineSearchResult.module.css";

function TimelineSearchResult(props: TimelineSearchResultProps) {
  const { date, title, description } = props;
  return (
    <div className={styles.timelineSearchResultContainer}>
      <div className={styles.timelineSearchResultDate}> {date} </div>
      <div className={styles.timelineSearchResultTitle}> {title} </div>
      <div className={styles.timelineSearchResultDescription}>
        {" "}
        {description}{" "}
      </div>
    </div>
  );
}

export default TimelineSearchResult;
