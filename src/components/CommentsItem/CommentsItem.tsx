import { CommentItemProps } from "./CommentsItem.types";
import styles from "./CommentsItem.module.css";

export default function CommentItem({
  author,
  type,
  date,
  text,
}: CommentItemProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          <div className={styles.style4}>
            <div className={styles.style5} data-cy="comment-author-type">
              {author}’s {type}
            </div>
            <div className={styles.style6} data-cy="comment-date">
              {date}
            </div>
          </div>
        </div>
        <div className={styles.style7} data-cy="comment-text">
          <div className={styles.style8}>{text}</div>
        </div>
      </div>
      {type === "Comment" && <div className={styles.style9} />}
    </div>
  );
}
