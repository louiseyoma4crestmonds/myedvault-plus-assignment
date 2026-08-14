import Image from "next/image";
import React from "react";
import { MobileChatEmptyStateActionProps } from "./MobileChatEmptyStateAction.types";
import styles from "./MobileChatEmptyStateAction.module.css";

export default function MobileChatEmptyStateAction({
  onClick,
}: MobileChatEmptyStateActionProps): JSX.Element {
  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick?.();
        }
      }}
      data-icon-only="No"
      data-icon="Left"
      data-size="Small"
      data-state="Default"
      data-type="Secondary"
      className={styles.container}
    >
      <Image src="/icons/blueplus.svg" alt="plus" width={15} height={15} />
      <div className={styles.text}>Start New Chat</div>
    </div>
  );
}
