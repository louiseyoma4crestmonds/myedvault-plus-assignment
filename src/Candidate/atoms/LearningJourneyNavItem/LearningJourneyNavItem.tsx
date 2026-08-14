import { LearningJourneyNavItemProps } from "./LearningJourneyNavItem.types";
import styles from "./LearningJourneyNavItem.module.css";

function LearningJourneyNavItem(props: LearningJourneyNavItemProps) {
  const { id, title, activeTab1, setActiveTab1, switchObjectiveOnMobile } =
    props;

  const handleClick = () => {
    setActiveTab1(id);
    if (id === "first") {
      switchObjectiveOnMobile("first");
    } else {
      switchObjectiveOnMobile(id);
    }
  };

  return (
    <div
      onClick={handleClick}
      onKeyDown={handleClick}
      role="button"
      tabIndex={0}
      className={`  ${
        activeTab1 === id
          ? `${styles.learningJourneyActiveNavItem}`
          : `${styles.learningJourneyNotActiveNavItem}`
      }  `}
    >
      {title}
    </div>
  );
}

export default LearningJourneyNavItem;
