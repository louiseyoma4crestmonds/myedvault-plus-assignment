import styles from "./TimelineToggle.module.css";
import { TimelineToggleProps } from "./TimelineToggle.types";

function TimelineToggle(props: TimelineToggleProps) {
  const { isToggle, id, title, setActiveToggle } = props;

  const handleToggle = () => {
    setActiveToggle(id);
  };

  return (
    <div className={styles.toggleContainer}>
      <div
        onClick={handleToggle}
        onKeyDown={handleToggle}
        role="button"
        tabIndex={0}
        className={`${
          isToggle === id
            ? `${styles.activeToggle}`
            : `${styles.inActiveToggle}`
        } `}
      >
        <div>
          <div className={styles.toggleWeekDiv}>{title} </div>
        </div>
      </div>
    </div>
  );
}

export default TimelineToggle;
