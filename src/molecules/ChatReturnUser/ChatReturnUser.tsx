import ChatReturnUserIcon from "@/atoms/ChatReturnUserIcon";
import ChatReturnUserHeading from "@/atoms/ChatReturnUserHeading";
import ChatReturnUserBody from "@/atoms/ChatReturnUserBody";
// import { ChatReturnUserProps } from "./ChatReturnUser.types"; // Removed unused import
import styles from "./ChatReturnUser.module.css";

export default function ChatReturnUser(): JSX.Element {
  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        <div className={styles.innerWrapper}>
          <ChatReturnUserIcon />
          <div className={styles.headingBodyWrapper}>
            <ChatReturnUserHeading />
            <ChatReturnUserBody />
          </div>
        </div>
      </div>
    </div>
  );
}
