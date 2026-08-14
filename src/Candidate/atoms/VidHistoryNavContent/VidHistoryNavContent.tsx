import { VidHistoryNavContentProps } from "./VidHistoryNavCotent.types";
import styles from "./VidHistoryNavContent.module.css";

function VidHistoryNavContent(props: VidHistoryNavContentProps) {
  const { id, activeTab, children } = props;

  return (
    <div>
      {activeTab === id ? (
        <div className={styles.vidHistoryNavContentContainer}> {children} </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default VidHistoryNavContent;
