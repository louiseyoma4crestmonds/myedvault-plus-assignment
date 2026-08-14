import { ChatUserRoleProps } from "./ChatUserRole.types";
import styles from "./ChatUserRole.module.css";

export default function ChatUserRole({ role }: ChatUserRoleProps): JSX.Element {
  return <p className={styles.style1}>{role}</p>;
}
