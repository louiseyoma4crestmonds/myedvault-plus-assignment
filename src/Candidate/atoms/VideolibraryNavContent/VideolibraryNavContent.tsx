import { VideoLibraryNavContentProps } from "./VideolibraryNavContent.types";
import styles from "./VideolibraryNavContent.module.css";

function VideolibraryNavContent(props: VideoLibraryNavContentProps) {
  const { id, activeTab, children } = props;

  return (
    <div>
      {activeTab === id ? (
        <div className={styles.videoLibraryNavContentContainer}>
          {" "}
          {children}{" "}
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default VideolibraryNavContent;
