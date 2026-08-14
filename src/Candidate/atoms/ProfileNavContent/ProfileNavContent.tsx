import { NavContent } from "./ProfileNavContent.types";
import styles from "./ProfileNavContent.module.css";

function ProfileNavContent(props: NavContent) {
  const { id, activeTab, children } = props;

  return (
    <div>
      {activeTab === id ? (
        <div className={styles.profileNavContentContainer}> {children} </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default ProfileNavContent;
