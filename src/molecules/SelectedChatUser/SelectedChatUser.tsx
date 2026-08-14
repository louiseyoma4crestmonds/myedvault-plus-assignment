import ChatUserAvatar from "@/atoms/ChatUserAvatar";
import ChatUserName from "@/atoms/ChatUserName";
import StartChatWidget from "@/atoms/StartChatWidget/StartChatWidget";
import { SelectedChatUserProps } from "./SelectedChatUser.types";
import styles from "./SelectedChatUser.module.css";

export default function SelectedChatUser({
  user,
  onStartNewChat,
}: SelectedChatUserProps): JSX.Element {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cardContent}>
          <ChatUserAvatar
            name={user.name}
            avatar={user.avatar}
            status={user.status}
          />
          <div className={styles.userInfo}>
            <ChatUserName name={user.name} />
            <div>...</div>
          </div>
          <div className={styles.time}>Just Now</div>
        </div>
      </div>
      <div className={styles.widgetWrapper}>
        <StartChatWidget onClick={onStartNewChat} />
      </div>
    </div>
  );
}
