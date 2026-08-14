import { ChatUserNameProps } from "./ChatUserName.types";
import styles from "./ChatUserName.module.css";

export default function ChatUserName({ name }: ChatUserNameProps): JSX.Element {
  return <p className={styles.style1}>{name}</p>;
}
