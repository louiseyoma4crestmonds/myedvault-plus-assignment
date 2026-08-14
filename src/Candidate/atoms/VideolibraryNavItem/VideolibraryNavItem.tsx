import { VideolibraryNavItemProps } from "./VideolibraryNavItem.types";
import styles from "./VideolibraryNavItem.module.css";

function VideolibraryNavItem(props: VideolibraryNavItemProps) {
  const { id, title, activeTab, setActiveTab, setDiv } = props;

  const handleClick = () => {
    setActiveTab(id);
    if (title === "History") {
      setDiv("invisible");
    }
    // setCurrentId(id)
  };

  return (
    <div
      onClick={handleClick}
      onKeyDown={handleClick}
      role="button"
      tabIndex={0}
      className={`  ${
        activeTab === id
          ? `${styles.videopageActiveNavItem}`
          : `${styles.videopageNotActiveNavItem}`
      }  `}
    >
      {title}
    </div>
  );
}

export default VideolibraryNavItem;
