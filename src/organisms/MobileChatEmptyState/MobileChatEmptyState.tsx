import MobileChatEmptyStateAction from "@/molecules/MobileChatEmptyStateAction";
import MobileChatEmptyStateContent from "@/molecules/MobileChatEmptyStateContent";
import React from "react";
import { MobileChatEmptyStateProps } from "./MobileChatEmptyState.types";
import styles from "./MobileChatEmptyState.module.css";

export default function MobileChatEmptyState({
  onStartNewChat,
}: MobileChatEmptyStateProps): JSX.Element {
  return (
    <div className={styles.container}>
      <MobileChatEmptyStateContent />
      <MobileChatEmptyStateAction onClick={onStartNewChat} />
    </div>
  );
}
