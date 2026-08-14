import { useState } from "react";
import ActivityColorCodeModal from "../ActivityColorCodeModal";
import styles from "./TimelineActivityColorCode.module.css";

function TimelineActivityColorCode() {
  const [showHover, setShowHover] = useState(false);
  const [showHoverOne, setShowHoverOne] = useState(false);
  const [showHoverTwo, setShowHoverTwo] = useState(false);
  const [showHoverThree, setShowHoverThree] = useState(false);

  const handleMouseEnter = () => {
    setShowHover(true);
  };
  const handleMouseEnterOne = () => {
    setShowHoverOne(true);
  };
  const handleMouseEnterTwo = () => {
    setShowHoverTwo(true);
  };
  const handleMouseEnterThree = () => {
    setShowHoverThree(true);
  };

  const handleMouseLeave = () => {
    setShowHover(false);
  };
  const handleMouseLeaveOne = () => {
    setShowHoverOne(false);
  };
  const handleMouseLeaveTwo = () => {
    setShowHoverTwo(false);
  };
  const handleMouseLeaveThree = () => {
    setShowHoverThree(false);
  };

  return (
    <div className={styles.timelineActivityContainer}>
      <span className={styles.timelineActivityInnerSpan}>
        Timeline Activity color code:
      </span>
      <div className="flex gap-4">
        <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <div className={styles.inactiveActivityColorDiv} />
          <span className={styles.activityColorCodeSpan}>Inactive</span>
        </div>
        <ActivityColorCodeModal
          content="Activity between 0-10"
          open={showHover}
        />
        <div
          onMouseEnter={handleMouseEnterOne}
          onMouseLeave={handleMouseLeaveOne}
        >
          <div className={styles.passiveActivityColorDiv} />
          <span className={styles.activityColorCodeSpan}>Passive</span>
        </div>
        <ActivityColorCodeModal
          content="Activity between 0-10"
          open={showHoverOne}
        />
        <div
          onMouseEnter={handleMouseEnterTwo}
          onMouseLeave={handleMouseLeaveTwo}
        >
          <div className={styles.averageActivityColorDiv} />
          <span className={styles.activityColorCodeSpan}>Average</span>
        </div>
        <ActivityColorCodeModal
          content="Activity between 0-10"
          open={showHoverTwo}
        />
        <div
          onMouseEnter={handleMouseEnterThree}
          onMouseLeave={handleMouseLeaveThree}
        >
          <div className={styles.activeActivityColorDiv} />
          <span className={styles.activityColorCodeSpan}>Active</span>
        </div>
        <ActivityColorCodeModal
          content="Activity between 0-10"
          open={showHoverThree}
        />
      </div>
    </div>
  );
}

export default TimelineActivityColorCode;
