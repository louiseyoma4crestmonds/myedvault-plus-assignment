import { ChatTitleProps } from "./ChatTitle.types";
import styles from "./ChatTitle.module.css";

export default function ChatTitle({ title }: ChatTitleProps): JSX.Element {
  return (
    <div className={styles.container}>
      <div className={styles.style1}>{title}</div>
    </div>
  );
}
