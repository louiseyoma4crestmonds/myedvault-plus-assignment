import React from "react";
import { DateSeparatorProps } from "./DateSeparator.types";
import styles from "./DateSeparator.module.css";

export default function DateSeparator({
  content,
}: DateSeparatorProps): JSX.Element {
  const isToday = content === "Today";
  return (
    <div className={styles.container}>
      <div
        className={`${styles.badge} ${isToday ? styles.badgeToday : styles.badgeDefault}`}
      >
        <div
          className={`${styles.text} ${isToday ? styles.textToday : styles.textDefault}`}
        >
          {content}
        </div>
      </div>
    </div>
  );
}
