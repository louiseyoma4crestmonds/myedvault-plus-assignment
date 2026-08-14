import { ProfileNavItemProps } from "./ProfileNavItem.types";
import styles from "./ProfileNavItem.module.css";

function ProfileNavItem(props: ProfileNavItemProps) {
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

export default ProfileNavItem;
