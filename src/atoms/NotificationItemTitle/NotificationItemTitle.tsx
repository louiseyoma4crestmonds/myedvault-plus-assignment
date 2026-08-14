import React from "react";
import styles from "./NotificationItemTitle.module.css";

interface NotificationItemTitleProps {
  title: string;
}

export default function NotificationItemTitle({
  title,
}: NotificationItemTitleProps) {
  return <div className={styles.style1}>{title}</div>;
}
