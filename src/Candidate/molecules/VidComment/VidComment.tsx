import { VidCommentProps } from "./VidComment.types";
import styles from "./VidComment.module.css";

function VidComment(props: VidCommentProps) {
  const { firstName, lastName, actualComment, profilePic } = props;

  return (
    <div className={styles.VidCommentWrapper}>
      <div className={styles.VidCommentImage}>
        <img
          src={profilePic}
          width="50px"
          height="50px"
          className="rounded-full"
          alt="profile"
        />
      </div>
      <div>
        <div className={styles.VidCommentName}>
          {" "}
          {firstName + " "}
          {lastName + " "}{" "}
        </div>
        <span> </span>
        <div className={styles.VidCommentText}> {actualComment} </div>
      </div>
    </div>
  );
}

export default VidComment;
