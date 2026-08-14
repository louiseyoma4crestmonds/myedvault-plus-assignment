import { NavItemProps } from "./TimelineNavItem.types";
import styles from "./TimelineNavItem.module.css";

function TimelineNavItem(props: NavItemProps) {
  const { id, title, activeTab, setActiveTab } = props;

  const handleClick = () => {
    setActiveTab(id);
  };

  return (
    <div
      onClick={handleClick}
      onKeyDown={handleClick}
      role="button"
      tabIndex={0}
      className={`  ${
        activeTab === id
          ? `${styles.activeNavItem}`
          : `${styles.notActiveNavItem}`
      }  `}
    >
      {title}
    </div>
  );
}

export default TimelineNavItem;
