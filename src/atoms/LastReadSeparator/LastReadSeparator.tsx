import React from "react";
import styles from "./LastReadSeparator.module.css";

export default function LastReadSeparator(): JSX.Element {
  return (
    <div className={styles.container}>
      <div className={styles.text}>Last read</div>
    </div>
  );
}
