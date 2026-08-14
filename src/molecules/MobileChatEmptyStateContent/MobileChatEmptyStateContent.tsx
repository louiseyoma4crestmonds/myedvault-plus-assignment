import Image from "next/image";
import React from "react";
import styles from "./MobileChatEmptyStateContent.module.css";

export default function MobileChatEmptyStateContent(): JSX.Element {
  return (
    <>
      <Image src="/icons/messages.svg" alt="chat" width={164} height={164} />
      <div className={styles.container}>
        <div className={styles.title}>Chats Empty</div>
        <div className={styles.description}>
          You do not have any chat yet. Start a new conversation by selecting
          any on your chat list. Happy collaborating!
        </div>
      </div>
    </>
  );
}
