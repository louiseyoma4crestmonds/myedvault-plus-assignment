import React from "react";
import Image from "next/image";
import styles from "./EmptyNotificationIcon.module.css";

export default function EmptyNotificationIcon() {
  return (
    <div className={styles.style1}>
      <Image
        src="/icons/notification-bing.svg"
        alt="Empty Notification"
        width={36}
        height={36}
      />
    </div>
  );
}
