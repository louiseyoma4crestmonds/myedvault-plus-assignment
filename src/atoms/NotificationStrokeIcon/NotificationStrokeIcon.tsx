import React from "react";
import Image from "next/image";
import styles from "./NotificationStrokeIcon.module.css";

export default function NotificationStrokeIcon() {
  return (
    <div className={styles.style1}>
      <Image src="/icons/stroke.svg" alt="stroke" width={16} height={16} />
    </div>
  );
}
