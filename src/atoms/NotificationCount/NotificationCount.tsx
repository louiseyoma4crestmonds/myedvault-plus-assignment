import React from "react";
import styles from "./NotificationCount.module.css";

interface NotificationCountProps {
  count: number;
}

export default function NotificationCount({ count }: NotificationCountProps) {
  return <div className={styles.style1}>{count}</div>;
}
