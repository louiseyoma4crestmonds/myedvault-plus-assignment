import Image from "next/image";
import { StartChatWidgetProps } from "./StartChatWidget.types";
import styles from "./StartChatWidget.module.css";

export default function StartChatWidget({
  onClick,
}: StartChatWidgetProps): JSX.Element {
  return (
    <button
      type="button"
      className={styles.style1}
      onClick={onClick}
      data-cy="start-chat-widget"
    >
      <Image src="/icons/plusadd.svg" alt="start chat" width={24} height={24} />
    </button>
  );
}
